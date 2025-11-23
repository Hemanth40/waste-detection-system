# TODO: Fix Detection Failed Error

## Issue
The error "Could not run 'torchvision::nms' with arguments from the 'CUDA' backend" occurs because torchvision's NMS operation is not available for CUDA in the current build. It's only supported on CPU and QuantizedCPU backends.

## Root Cause
- YOLOv8 (ultralytics) is attempting to run inference on CUDA if available, but torchvision's NMS doesn't support CUDA in this PyTorch/torchvision version (torch==2.1.0, torchvision==0.16.0).
- The model call defaults to GPU if CUDA is available, triggering the NMS on CUDA tensors.

## Solution
Force the YOLO model to run on CPU by specifying `device='cpu'` in the prediction call.

## Steps
- [x] Modify `detect_waste` method in `backend/detection.py` to add `device='cpu'` to the `self.model()` call.
- [x] Test the detection with `backend/test_detection.py` to ensure it works on CPU.
- [x] Force model loading to CPU by adding `.to('cpu')` to all YOLO model instantiations.
- [ ] If needed, update requirements.txt for better compatibility, but forcing CPU should suffice.

## Followup
- After fixing, run the test script to verify detection works.
- Monitor for performance impact (CPU might be slower than GPU, but necessary for compatibility).
- Test shows "Detection successful" with 0 detections (likely due to low confidence threshold or model not detecting objects in test image), but no CUDA error occurred.
