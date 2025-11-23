from pydantic import BaseModel, EmailStr
from typing import List, Dict, Optional, Any
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v, field=None, config=None):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, core_schema, handler):
        return {"type": "string"}

# User Models
class UserBase(BaseModel):
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserInDB(UserBase):
    id: Optional[str] = None
    hashed_password: str
    created_at: datetime
    is_active: bool = True

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        json_schema_extra = {
            "example": {
                "id": "60d5ecb74b24c72b8c8b4567",
                "email": "user@example.com",
                "full_name": "John Doe",
                "hashed_password": "hashed_password_here",
                "created_at": "2023-01-01T00:00:00Z",
                "is_active": True
            }
        }

class UserResponse(UserBase):
    id: str
    created_at: datetime
    is_active: bool

    class Config:
        json_schema_extra = {
            "example": {
                "id": "60d5ecb74b24c72b8c8b4567",
                "email": "user@example.com",
                "full_name": "John Doe",
                "created_at": "2023-01-01T00:00:00Z",
                "is_active": True
            }
        }

# Detection Models
class DetectionResult(BaseModel):
    class_name: str
    confidence: float
    count: int
    bbox: List[float]  # [x1, y1, x2, y2]
    category: str
    recyclable: bool
    disposal_instructions: str
    gemini_analysis: Optional[str] = None

class DetectionResponse(BaseModel):
    id: str
    user_id: str
    image_path: str
    annotated_image_path: Optional[str] = None
    detections: List[DetectionResult]
    total_items: int
    recyclable_percentage: float
    summary: str
    timestamp: datetime

    class Config:
        json_schema_extra = {
            "example": {
                "id": "60d5ecb74b24c72b8c8b4567",
                "user_id": "60d5ecb74b24c72b8c8b4567",
                "image_path": "uploads/detection_123.jpg",
                "detections": [
                    {
                        "class_name": "plastic_bottle",
                        "confidence": 0.92,
                        "count": 2,
                        "bbox": [100, 200, 150, 300],
                        "category": "plastic",
                        "recyclable": True,
                        "disposal_instructions": "Rinse and place in recycling bin",
                        "gemini_analysis": "PET plastic bottles commonly used for beverages"
                    }
                ],
                "total_items": 7,
                "recyclable_percentage": 100.0,
                "summary": "All detected items are recyclable!",
                "timestamp": "2023-01-01T00:00:00Z"
            }
        }

class DetectionCreate(BaseModel):
    image_path: str
    detections: List[DetectionResult]
    total_items: int
    recyclable_percentage: float
    summary: str

# Authentication Models
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# API Response Models
class APIResponse(BaseModel):
    success: bool
    message: str
    data: Optional[Any] = None

class DetectionRequest(BaseModel):
    pass  # Image will be uploaded as multipart/form-data
