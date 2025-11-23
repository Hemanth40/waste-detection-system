from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
import bcrypt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pymongo.collection import Collection
from motor.motor_asyncio import AsyncIOMotorCollection

from config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES
from models import UserInDB, TokenData

# Password hashing using bcrypt directly
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""
    try:
        return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))
    except Exception:
        return False

def get_password_hash(password: str) -> str:
    """Hash a password."""
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

# JWT token operations
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Create JWT access token."""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(token: str) -> Optional[TokenData]:
    """Verify and decode JWT token."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            return None
        token_data = TokenData(email=email)
        return token_data
    except JWTError:
        return None

# Authentication dependencies
security = HTTPBearer()

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    """Get current authenticated user."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    token = credentials.credentials
    token_data = verify_token(token)

    if token_data is None:
        raise credentials_exception

    # Use global database connection
    users_coll = get_users_collection()

    user = await users_coll.find_one({"email": token_data.email})
    if user is None:
        raise credentials_exception

    return UserInDB(**user)

# Global database connection for dependency injection
_client = None
_db = None
_users_collection = None

def get_db_client():
    global _client
    if _client is None:
        from motor.motor_asyncio import AsyncIOMotorClient
        from config import MONGODB_URL
        _client = AsyncIOMotorClient(MONGODB_URL)
    return _client

def get_database():
    global _db
    if _db is None:
        from config import DATABASE_NAME
        _db = get_db_client()[DATABASE_NAME]
    return _db

def get_users_collection():
    global _users_collection
    if _users_collection is None:
        _users_collection = get_database().users
    return _users_collection

async def get_current_user_test(token: str, users_collection) -> UserInDB:
    """Test version of get_current_user that accepts token and collection directly."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    token_data = verify_token(token)

    if token_data is None:
        raise credentials_exception

    user = await users_collection.find_one({"email": token_data.email})
    if user is None:
        raise credentials_exception

    return UserInDB(**user)

async def get_current_active_user(current_user: UserInDB = Depends(get_current_user)) -> UserInDB:
    """Get current active user."""
    if not current_user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    return current_user

# User management functions
async def authenticate_user(users_collection: AsyncIOMotorCollection, email: str, password: str) -> Optional[UserInDB]:
    """Authenticate user with email and password."""
    user = await users_collection.find_one({"email": email})
    if not user:
        return None
    if not verify_password(password, user["hashed_password"]):
        return None
    return UserInDB(**user)

async def get_user_by_email(users_collection: AsyncIOMotorCollection, email: str) -> Optional[UserInDB]:
    """Get user by email."""
    user = await users_collection.find_one({"email": email})
    if user:
        return UserInDB(**user)
    return None

async def create_user(users_collection: AsyncIOMotorCollection, user_data: dict) -> UserInDB:
    """Create new user."""
    # Check if user already exists
    existing_user = await get_user_by_email(users_collection, user_data["email"])
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Hash password
    hashed_password = get_password_hash(user_data["password"])

    # Create user document
    user_doc = {
        "email": user_data["email"],
        "full_name": user_data["full_name"],
        "hashed_password": hashed_password,
        "created_at": datetime.utcnow(),
        "is_active": True
    }

    # Insert user
    result = await users_collection.insert_one(user_doc)
    user_id = str(result.inserted_id)

    # Update the document with the id field
    await users_collection.update_one(
        {"_id": result.inserted_id},
        {"$set": {"id": user_id}}
    )

    # Create UserInDB with proper id
    user = UserInDB(
        id=user_id,
        email=user_data["email"],
        full_name=user_data["full_name"],
        hashed_password=hashed_password,
        created_at=user_doc["created_at"],
        is_active=True
    )

    return user
