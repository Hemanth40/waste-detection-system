from fastapi import FastAPI, UploadFile, File, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import os
import uuid
from pathlib import Path
import aiofiles

from config import (
    MONGODB_URL, DATABASE_NAME, UPLOAD_DIR, MAX_FILE_SIZE, ALLOWED_EXTENSIONS
)
from models import (
    UserCreate, UserResponse, LoginRequest, Token, DetectionResponse,
    APIResponse, DetectionCreate
)
from auth import (
    authenticate_user, create_access_token, get_current_active_user,
    create_user, get_user_by_email
)
from detection import get_detector

# Initialize FastAPI app
app = FastAPI(
    title="Waste Detection API",
    description="AI-powered waste detection and classification API",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files for uploads
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# Database connection
client = AsyncIOMotorClient(MONGODB_URL)
db = client[DATABASE_NAME]

# Collections
users_collection = db.users
detections_collection = db.detections

# Dependency to get database
async def get_database():
    return db

# Dependency to get users collection
async def get_users_collection():
    return users_collection

# Startup event
@app.on_event("startup")
async def startup_event():
    """Initialize database and create indexes."""
    # Create indexes
    await users_collection.create_index("email", unique=True)
    await detections_collection.create_index("user_id")
    await detections_collection.create_index("timestamp")

    print("Database connected and indexes created")

# Health check
@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Debug endpoint
@app.get("/debug_user")
async def debug_user(current_user = Depends(get_current_active_user)):
    """Debug endpoint to check user object."""
    return {
        "user_id": current_user.id,
        "user_id_type": str(type(current_user.id)),
        "user_dict": current_user.model_dump() if hasattr(current_user, 'model_dump') else str(current_user)
    }

# Test detection endpoint
@app.post("/test_detect")
async def test_detect(current_user = Depends(get_current_active_user)):
    """Test detection endpoint that doesn't require file upload."""
    try:
        # Create a simple test image in memory
        from PIL import Image, ImageDraw
        import tempfile
        import os

        img = Image.new('RGB', (200, 200), color='white')
        draw = ImageDraw.Draw(img)
        draw.rectangle([50, 50, 150, 150], fill='red', outline='red')

        with tempfile.NamedTemporaryFile(suffix='.jpg', delete=False) as tmp:
            img.save(tmp.name)
            temp_path = tmp.name

        # Run detection
        detector = get_detector()
        results = detector.detect_waste(temp_path)

        # Clean up
        os.unlink(temp_path)

        # Save detection results to database
        detection_doc = {
            "user_id": current_user.id,
            "image_path": temp_path,
            "annotated_image_path": results.get("annotated_image_path"),
            "detections": [d.model_dump() for d in results["detections"]],
            "total_items": results["total_items"],
            "recyclable_percentage": results["recyclable_percentage"],
            "summary": results["summary"],
            "timestamp": datetime.utcnow()
        }

        result = await detections_collection.insert_one(detection_doc)
        detection_id = str(result.inserted_id)

        # Prepare response
        response_data = DetectionResponse(
            id=detection_id,
            user_id=str(current_user.id),
            image_path=f"/uploads/test_image.jpg",
            detections=results["detections"],
            total_items=results["total_items"],
            recyclable_percentage=results["recyclable_percentage"],
            summary=results["summary"],
            timestamp=detection_doc["timestamp"]
        )

        return APIResponse(
            success=True,
            message="Test detection completed successfully",
            data=response_data
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Test detection failed: {str(e)}"
        )

# Authentication endpoints
@app.post("/auth/signup", response_model=APIResponse)
async def signup(user_data: UserCreate):
    """User registration endpoint."""
    try:
        user = await create_user(users_collection, user_data.dict())
        return APIResponse(
            success=True,
            message="User created successfully",
            data=UserResponse(
                id=str(user.id),
                email=user.email,
                full_name=user.full_name,
                created_at=user.created_at,
                is_active=user.is_active
            )
        )
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )

@app.post("/auth/login", response_model=APIResponse)
async def login(login_data: LoginRequest):
    """User login endpoint."""
    try:
        user = await authenticate_user(
            users_collection,
            login_data.email,
            login_data.password
        )

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password"
            )

        # Create access token
        access_token = create_access_token(data={"sub": user.email})

        return APIResponse(
            success=True,
            message="Login successful",
            data={
                "access_token": access_token,
                "token_type": "bearer",
                "user": UserResponse(
                    id=str(user.id),
                    email=user.email,
                    full_name=user.full_name,
                    created_at=user.created_at,
                    is_active=user.is_active
                )
            }
        )
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Login failed: {str(e)}"
        )

# Detection endpoints
@app.post("/detect", response_model=APIResponse)
async def detect_waste(
    file: UploadFile = File(...),
    current_user = Depends(get_current_active_user)
):
    """Waste detection endpoint."""
    try:
        # Validate file
        if not file.filename:
            raise HTTPException(status_code=400, detail="No file provided")

        # Check file extension
        file_ext = Path(file.filename).suffix.lower()
        if file_ext not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail=f"File type not allowed. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
            )

        # Check file size
        file_content = await file.read()
        if len(file_content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=400,
                detail=f"File too large. Maximum size: {MAX_FILE_SIZE // (1024*1024)}MB"
            )

        # Generate unique filename
        unique_id = str(uuid.uuid4())
        filename = f"{unique_id}_{file.filename}"
        file_path = os.path.join(UPLOAD_DIR, filename)

        # Save file
        async with aiofiles.open(file_path, 'wb') as f:
            await f.write(file_content)

        # Run detection
        detector = get_detector()
        results = detector.detect_waste(file_path)

        # Get annotated image path and create URL
        annotated_image_path = results.get("annotated_image_path")
        annotated_image_url = None
        if annotated_image_path and os.path.exists(annotated_image_path):
            annotated_filename = os.path.basename(annotated_image_path)
            annotated_image_url = f"/uploads/{annotated_filename}"

        # Save detection results to database
        detection_doc = {
            "user_id": current_user.id,
            "image_path": file_path,
            "annotated_image_path": annotated_image_path,
            "detections": [d.model_dump() for d in results["detections"]],
            "total_items": results["total_items"],
            "recyclable_percentage": results["recyclable_percentage"],
            "summary": results["summary"],
            "timestamp": datetime.utcnow()
        }

        result = await detections_collection.insert_one(detection_doc)
        detection_id = str(result.inserted_id)

        # Prepare response
        response_data = DetectionResponse(
            id=detection_id,
            user_id=str(current_user.id),
            image_path=f"/uploads/{filename}",
            detections=results["detections"],
            total_items=results["total_items"],
            recyclable_percentage=results["recyclable_percentage"],
            summary=results["summary"],
            timestamp=detection_doc["timestamp"]
        )

        # Add annotated image URL to response if available
        if annotated_image_url:
            response_data.annotated_image_path = annotated_image_url

        return APIResponse(
            success=True,
            message="Detection completed successfully",
            data=response_data
        )

    except HTTPException as e:
        raise e
    except Exception as e:
        # Clean up file if detection failed
        if 'file_path' in locals() and os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Detection failed: {str(e)}"
        )

# Get user detections history
@app.get("/detections", response_model=APIResponse)
async def get_user_detections(
    current_user: UserResponse = Depends(get_current_active_user),
    skip: int = 0,
    limit: int = 10
):
    """Get user's detection history."""
    try:
        detections = []
        cursor = detections_collection.find(
            {"user_id": current_user.id}
        ).sort("timestamp", -1).skip(skip).limit(limit)

        async for detection in cursor:
            detection["id"] = str(detection["_id"])
            detection["user_id"] = str(detection["user_id"])
            del detection["_id"]
            detections.append(DetectionResponse(**detection))

        return APIResponse(
            success=True,
            message="Detections retrieved successfully",
            data=detections
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve detections: {str(e)}"
        )

# Get specific detection
@app.get("/detections/{detection_id}", response_model=APIResponse)
async def get_detection(
    detection_id: str,
    current_user: UserResponse = Depends(get_current_active_user)
):
    """Get specific detection by ID."""
    try:
        from bson import ObjectId
        detection = await detections_collection.find_one({
            "_id": ObjectId(detection_id),
            "user_id": current_user.id
        })

        if not detection:
            raise HTTPException(status_code=404, detail="Detection not found")

        detection["id"] = str(detection["_id"])
        detection["user_id"] = str(detection["user_id"])
        del detection["_id"]

        return APIResponse(
            success=True,
            message="Detection retrieved successfully",
            data=DetectionResponse(**detection)
        )
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve detection: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
