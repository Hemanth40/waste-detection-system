from detection import get_detector
import os

def test_detection():
    detector = get_detector()
    # Use one of the existing test images
    test_image = 'uploads/4d712ebf-004d-4450-9c27-35862248b813_test_objects.jpg'

    if os.path.exists(test_image):
        result = detector.detect_waste(test_image)
        print('Detection successful')
        print('Annotated image:', result['annotated_image_path'])
        print('Total items:', result['total_items'])
        print('Detections:', len(result['detections']))
        for det in result['detections']:
            print(f"  - {det.class_name}: {det.count} items")
    else:
        print('Test image not found')

if __name__ == "__main__":
    test_detection()
