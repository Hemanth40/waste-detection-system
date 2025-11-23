from decouple import config
import os

# MongoDB Configuration
MONGODB_URL = config("MONGODB_URL", default="mongodb://localhost:27017")
DATABASE_NAME = config("DATABASE_NAME", default="waste_detection")

# JWT Configuration
SECRET_KEY = config("SECRET_KEY", default="your-secret-key-here-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# File Upload Configuration
UPLOAD_DIR = "uploads"
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".tiff"}

# YOLO Model Configuration
YOLO_MODEL_PATH = config("YOLO_MODEL_PATH", default="best.pt")
CONFIDENCE_THRESHOLD = 0.1  # Lower threshold for more detections
IOU_THRESHOLD = 0.45

# Waste Classification Categories (expandable) - mapped to COCO classes for waste detection
WASTE_CATEGORIES = {
    "plastic": ["bottle", "cup", "bowl", "fork", "knife", "spoon"],  # Plastic items
    "paper": ["book"],  # Paper/cardboard items
    "metal": [],  # Metal items (limited in COCO)
    "glass": ["wine glass"],  # Glass items
    "organic": ["banana", "apple", "sandwich", "orange", "broccoli", "carrot", "hot dog", "pizza", "donut", "cake"],  # Food waste
    "electronic": ["cell phone", "remote", "keyboard", "mouse", "laptop", "tv", "microwave", "toaster"],  # Electronic waste
    "other": ["backpack", "umbrella", "handbag", "tie", "suitcase", "frisbee", "sports ball", "kite", "baseball bat", "baseball glove", "skateboard", "surfboard", "tennis racket", "chair", "couch", "potted plant", "bed", "dining table", "toilet", "sink", "refrigerator", "clock", "vase", "scissors", "teddy bear", "hair drier", "toothbrush"]  # Other waste items
}

# Recyclability mapping - updated for COCO classes
RECYCLABILITY_MAP = {
    "bottle": {"recyclable": True, "instructions": "Rinse and place in recycling bin"},
    "cup": {"recyclable": True, "instructions": "Rinse and place in recycling bin"},
    "bowl": {"recyclable": True, "instructions": "Rinse and place in recycling bin"},
    "fork": {"recyclable": True, "instructions": "Rinse and place in recycling bin"},
    "knife": {"recyclable": True, "instructions": "Rinse and place in recycling bin"},
    "spoon": {"recyclable": True, "instructions": "Rinse and place in recycling bin"},
    "book": {"recyclable": True, "instructions": "Place in paper recycling"},
    "wine glass": {"recyclable": True, "instructions": "Rinse and place in glass recycling"},
    "banana": {"recyclable": False, "instructions": "Compost or general waste"},
    "apple": {"recyclable": False, "instructions": "Compost or general waste"},
    "sandwich": {"recyclable": False, "instructions": "Compost or general waste"},
    "orange": {"recyclable": False, "instructions": "Compost or general waste"},
    "broccoli": {"recyclable": False, "instructions": "Compost or general waste"},
    "carrot": {"recyclable": False, "instructions": "Compost or general waste"},
    "hot dog": {"recyclable": False, "instructions": "Compost or general waste"},
    "pizza": {"recyclable": False, "instructions": "Compost or general waste"},
    "donut": {"recyclable": False, "instructions": "Compost or general waste"},
    "cake": {"recyclable": False, "instructions": "Compost or general waste"},
    "cell phone": {"recyclable": True, "instructions": "Take to electronic waste collection"},
    "remote": {"recyclable": True, "instructions": "Take to electronic waste collection"},
    "keyboard": {"recyclable": True, "instructions": "Take to electronic waste collection"},
    "mouse": {"recyclable": True, "instructions": "Take to electronic waste collection"},
    "laptop": {"recyclable": True, "instructions": "Take to electronic waste collection"},
    "tv": {"recyclable": True, "instructions": "Take to electronic waste collection"},
    "microwave": {"recyclable": True, "instructions": "Take to electronic waste collection"},
    "toaster": {"recyclable": True, "instructions": "Take to electronic waste collection"}
}

# Create upload directory if it doesn't exist
os.makedirs(UPLOAD_DIR, exist_ok=True)
