import os
import cv2
import numpy as np
from ultralytics import YOLO
from typing import List, Dict, Any, Tuple
import requests
from PIL import Image
import torch
from pathlib import Path

# Force CPU usage to avoid CUDA issues with torchvision NMS
os.environ['CUDA_VISIBLE_DEVICES'] = ''
torch.cuda.is_available = lambda: False
torch.cuda.device_count = lambda: 0

from config import (
    YOLO_MODEL_PATH, CONFIDENCE_THRESHOLD, IOU_THRESHOLD,
    WASTE_CATEGORIES, RECYCLABILITY_MAP, UPLOAD_DIR
)
from models import DetectionResult

class WasteDetector:
    def __init__(self, model_path: str = YOLO_MODEL_PATH):
        """Initialize the waste detector with YOLO model."""
        self.model_path = model_path
        self.model = None
        self.load_model()

    def load_model(self):
        """Load YOLO model."""
        try:
            # Force CPU usage to avoid CUDA issues with torchvision NMS
            # Set environment variables before importing torch
            os.environ['CUDA_VISIBLE_DEVICES'] = ''
            # Override torch.cuda.is_available to always return False
            torch.cuda.is_available = lambda: False
            torch.cuda.device_count = lambda: 0

            # Try to load fine-tuned waste detection model first
            if os.path.exists(self.model_path):
                self.model = YOLO(self.model_path).to('cpu')
                print(f"Loaded fine-tuned waste detection model: {self.model_path}")
            else:
                # Fallback to YOLOv8x with COCO pre-trained weights
                self.model = YOLO('yolov8x.pt').to('cpu')
                print("Loaded YOLOv8x model with COCO pre-trained weights (fine-tuned model not found)")
        except Exception as e:
            print(f"Error loading model {self.model_path}: {e}")
            # Fallback to YOLOv8 nano if both fail
            try:
                self.model = YOLO('yolov8n.pt').to('cpu')
                print("Fallback: Loaded YOLOv8n model")
            except Exception as e2:
                raise Exception(f"Could not load any YOLO model: {e2}")

    def detect_waste(self, image_path: str) -> Dict[str, Any]:
        """Detect waste objects in image."""
        try:
            # Run actual YOLO detection on CPU to avoid CUDA NMS issues
            results = self.model(image_path, conf=CONFIDENCE_THRESHOLD, iou=IOU_THRESHOLD, device='cpu')

            detections = []

            # Process YOLO results into a list of individual detections
            for result in results:
                boxes = result.boxes
                if boxes is not None:
                    for box in boxes:
                        # Get bounding box coordinates
                        bbox = box.xyxy[0].cpu().numpy().astype(int).tolist()

                        # Get class name and confidence
                        class_id = int(box.cls[0])
                        confidence = float(box.conf[0])
                        class_name = result.names[class_id]

                        # Map to waste category and get recyclability info
                        category = self._map_to_waste_category(class_name)
                        recyclability_info = self._get_recyclability_info(class_name)

                        # Generate analysis
                        gemini_analysis = self._generate_analysis(class_name, category)

                        detection = DetectionResult(
                            class_name=class_name,
                            confidence=confidence,
                            count=1,
                            bbox=bbox,
                            category=category,
                            recyclable=recyclability_info.get("recyclable", False),
                            disposal_instructions=recyclability_info.get("instructions", "Check local guidelines"),
                            gemini_analysis=gemini_analysis
                        )
                        detections.append(detection)

            # Crucial Step 1: Annotate the image using the full list of individual detections
            # This ensures every single detected item gets a bounding box on the image.
            annotated_image_path = self._create_annotated_image(image_path, detections)

            # Step 2: Aggregate the individual detections by class name for the summary
            aggregated_detections = self._aggregate_detections(detections)

            # Step 3: Calculate statistics based on the aggregated results
            total_items = sum(d.count for d in aggregated_detections) # Correctly sum counts
            recyclable_count = sum(d.count for d in aggregated_detections if d.recyclable)
            recyclable_percentage = (recyclable_count / total_items * 100) if total_items > 0 else 0

            # Step 4: Generate a summary
            summary = self._generate_summary(aggregated_detections, recyclable_percentage)

            # Step 5: Return the final payload
            return {
                "detections": aggregated_detections,
                "total_items": total_items,
                "recyclable_percentage": recyclable_percentage,
                "summary": summary,
                "annotated_image_path": annotated_image_path
            }

        except Exception as e:
            raise Exception(f"Detection failed: {str(e)}")

    def _map_to_waste_category(self, class_name: str) -> str:
        """Map YOLO class name to waste category."""
        class_lower = class_name.lower()

        for category, items in WASTE_CATEGORIES.items():
            if any(item in class_lower for item in items):
                return category

        # Try partial matches
        if "plastic" in class_lower:
            return "plastic"
        elif "paper" in class_lower or "cardboard" in class_lower:
            return "paper"
        elif "metal" in class_lower or "can" in class_lower:
            return "metal"
        elif "glass" in class_lower:
            return "glass"
        elif any(word in class_lower for word in ["food", "vegetable", "fruit", "organic"]):
            return "organic"
        elif any(word in class_lower for word in ["battery", "electronic", "device"]):
            return "electronic"
        else:
            return "other"

    def _get_recyclability_info(self, class_name: str) -> Dict[str, Any]:
        """Get recyclability information for a class."""
        class_key = class_name.lower().replace(" ", "_")

        if class_key in RECYCLABILITY_MAP:
            return RECYCLABILITY_MAP[class_key]

        # Default based on category
        category = self._map_to_waste_category(class_name)
        if category in ["plastic", "paper", "metal", "glass"]:
            return {
                "recyclable": True,
                "instructions": f"Place in {category} recycling bin"
            }
        else:
            return {
                "recyclable": False,
                "instructions": "Dispose in general waste"
            }

    def _generate_analysis(self, class_name: str, category: str) -> str:
        """Generate AI analysis text (simulating Gemini)."""
        analyses = {
            "plastic_bottle": "PET plastic bottles commonly used for beverages. They are highly recyclable and should be rinsed before recycling to prevent contamination.",
            "cardboard_box": "Cardboard boxes are made from recycled paper fibers. They have one of the highest recycling rates and can be recycled multiple times.",
            "aluminum_can": "Aluminum cans are infinitely recyclable and retain their properties through multiple recycling cycles. Crushing them saves space in recycling bins.",
            "glass_jar": "Glass jars can be recycled endlessly without loss of quality. Remove any metal or plastic components before recycling.",
            "plastic_bag": "Thin plastic bags can contaminate recycling streams. They should be returned to stores that accept them for recycling.",
            "food_waste": "Organic waste should be composted if possible, or disposed in general waste. Composting reduces methane emissions from landfills.",
            "battery": "Batteries contain hazardous materials and should be taken to specialized electronic waste collection points.",
            "electronic_device": "Electronic waste contains valuable and hazardous materials. Recycle through certified e-waste programs."
        }

        class_key = class_name.lower().replace(" ", "_")
        return analyses.get(class_key, f"This appears to be {category} waste. Check local recycling guidelines for proper disposal.")

    def _aggregate_detections(self, detections: List[DetectionResult]) -> List[DetectionResult]:
        """Aggregate detections by class name."""
        aggregated = {}

        for detection in detections:
            key = detection.class_name
            if key not in aggregated:
                aggregated[key] = DetectionResult(
                    class_name=detection.class_name,
                    confidence=detection.confidence,
                    count=1,
                    bbox=detection.bbox,
                    category=detection.category,
                    recyclable=detection.recyclable,
                    disposal_instructions=detection.disposal_instructions,
                    gemini_analysis=detection.gemini_analysis
                )
            else:
                aggregated[key].count += 1
                # Keep highest confidence
                if detection.confidence > aggregated[key].confidence:
                    aggregated[key].confidence = detection.confidence
                    aggregated[key].bbox = detection.bbox

        return list(aggregated.values())

    def _generate_summary(self, detections: List[DetectionResult], recyclable_percentage: float) -> str:
        """Generate summary text."""
        if not detections:
            return "No waste items detected in the image."

        total_items = sum(d.count for d in detections)
        recyclable_items = sum(d.count for d in detections if d.recyclable)

        if recyclable_percentage >= 80:
            return f"Excellent! {recyclable_items} out of {total_items} items are recyclable. Great job sorting your waste."
        elif recyclable_percentage >= 60:
            return f"Good job! {recyclable_items} out of {total_items} items are recyclable. Consider checking local guidelines for the remaining items."
        else:
            return f"{recyclable_items} out of {total_items} items are recyclable. Review local recycling guidelines to improve your waste sorting."

    def _create_annotated_image(self, image_path: str, detections: List[DetectionResult]) -> str:
        """Create annotated image with bounding boxes and labels."""
        try:
            # Read the image
            image = cv2.imread(image_path)
            if image is None:
                raise Exception(f"Could not read image: {image_path}")

            # Colors for different categories
            colors = {
                'plastic': (0, 255, 255),    # Cyan
                'paper': (255, 255, 0),      # Yellow
                'metal': (255, 0, 255),      # Magenta
                'glass': (0, 255, 0),        # Green
                'organic': (128, 128, 128),  # Gray
                'electronic': (255, 0, 0),   # Red
                'other': (255, 165, 0)       # Orange
            }

            # Draw bounding boxes and labels
            for detection in detections:
                bbox = detection.bbox
                if len(bbox) == 4:
                    x1, y1, x2, y2 = bbox
                else:
                    print(f"Invalid bbox format: {bbox}")
                    continue

                # Get color based on category
                color = colors.get(detection.category, (255, 255, 255))

                # Draw bounding box
                cv2.rectangle(image, (int(x1), int(y1)), (int(x2), int(y2)), color, 3)

                # Create label text
                label = f"{detection.class_name}: {detection.confidence:.2f}"

                # Get text size for background rectangle
                (text_width, text_height), baseline = cv2.getTextSize(
                    label, cv2.FONT_HERSHEY_SIMPLEX, 0.7, 2
                )

                # Draw background rectangle for text
                cv2.rectangle(image, (int(x1), int(y1) - text_height - 10),
                            (int(x1) + text_width, int(y1)), color, -1)

                # Draw text
                cv2.putText(image, label, (int(x1), int(y1) - 5),
                           cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)

            # Generate unique filename for annotated image
            base_name = os.path.basename(image_path)
            name_without_ext = os.path.splitext(base_name)[0]
            annotated_filename = f"annotated_{name_without_ext}_{os.path.splitext(base_name)[1]}"
            annotated_path = os.path.join(os.path.dirname(image_path), annotated_filename)

            # Save the annotated image
            cv2.imwrite(annotated_path, image)

            return annotated_path

        except Exception as e:
            print(f"Error creating annotated image: {e}")
            # Return original image path if annotation fails
            return image_path

# Global detector instance
detector = WasteDetector()

def get_detector() -> WasteDetector:
    """Get the global waste detector instance."""
    return detector
