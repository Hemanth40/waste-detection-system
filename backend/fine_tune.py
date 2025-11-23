"""
YOLOv8x Fine-tuning Script for Waste Detection

This script fine-tunes a YOLOv8x model on a custom waste detection dataset.
It includes data preparation, training, and evaluation.
"""

import os
import yaml
import torch
from ultralytics import YOLO
from pathlib import Path
import argparse
from datetime import datetime

def create_dataset_yaml(dataset_path: str, output_path: str):
    """
    Create dataset YAML configuration file for YOLO training.

    Args:
        dataset_path: Path to dataset directory
        output_path: Path to save YAML file
    """
    dataset_config = {
        'path': dataset_path,
        'train': 'images/train',
        'val': 'images/val',
        'test': 'images/test',
        'names': {
            # Plastic Waste
            0: 'plastic_bottle',
            1: 'plastic_cup',
            2: 'plastic_bag',
            3: 'food_container_plastic',
            4: 'shampoo_bottle',
            5: 'detergent_bottle',
            6: 'toothpaste_tube',
            7: 'straw',
            8: 'plastic_spoon',
            9: 'plastic_lid',
            10: 'plastic_tray',
            11: 'cling_film',
            12: 'disposable_plate',
            13: 'broken_plastic',
            14: 'bottle_cap_plastic',
            # Metal Waste
            15: 'metal_can',
            16: 'soda_can',
            17: 'tin_can',
            18: 'aluminum_foil',
            19: 'aerosol_can',
            20: 'bottle_cap_metal',
            21: 'metal_lid',
            22: 'spray_can',
            23: 'food_can',
            24: 'metal_jar',
            # Paper & Cardboard Waste
            25: 'cardboard_box',
            26: 'paper_cup',
            27: 'tissue_paper',
            28: 'newspaper',
            29: 'magazine',
            30: 'paper_bag',
            31: 'carton',
            32: 'notebook',
            33: 'paper_plate',
            34: 'cardboard_tube',
            # Organic / Food Waste
            35: 'food_scraps',
            36: 'fruit_peel',
            37: 'vegetable_peel',
            38: 'eggshell',
            39: 'coffee_grounds',
            40: 'tea_bag',
            41: 'bread_slice',
            42: 'leftover_food',
            43: 'cooked_meat',
            44: 'bones',
            # Glass Waste
            45: 'glass_bottle',
            46: 'glass_jar',
            47: 'broken_glass',
            48: 'light_bulb',
            49: 'mirror_fragment'
        }
    }

    with open(output_path, 'w') as f:
        yaml.dump(dataset_config, f, default_flow_style=False)

    print(f"Dataset YAML created at {output_path}")

def fine_tune_model(
    model_path: str = 'yolov8n.pt',
    data_yaml: str = 'dataset.yaml',
    epochs: int = 5,
    batch_size: int = 4,
    img_size: int = 320,
    project: str = 'waste_detection',
    name: str = 'yolov8n_fine_tuned',
    device: str = None
):
    """
    Fine-tune YOLO model on waste detection dataset.

    Args:
        model_path: Path to pre-trained model
        data_yaml: Path to dataset YAML
        epochs: Number of training epochs
        batch_size: Batch size for training
        img_size: Image size for training
        project: Project name for saving results
        name: Experiment name
        device: Device to use for training ('cuda', 'cpu', or None for auto)
    """
    print("Starting YOLOv8x fine-tuning...")

    # Check GPU availability
    if torch.cuda.is_available():
        gpu_count = torch.cuda.device_count()
        print(f"GPU available: {gpu_count} GPU(s) detected")
        for i in range(gpu_count):
            print(f"  GPU {i}: {torch.cuda.get_device_name(i)}")
    else:
        print("No GPU detected, using CPU")

    # Determine device - force GPU for fine-tuning
    if device is None:
        if torch.cuda.is_available():
            device = 'cuda'
        else:
            device = 'cpu'  # Fallback to CPU if GPU not available
    elif device == 'cuda' and not torch.cuda.is_available():
        device = 'cpu'  # Fallback to CPU

    print(f"Using device: {device}")

    # Load model
    model = YOLO(model_path)

    # Training configuration
    training_args = {
        'data': data_yaml,
        'epochs': epochs,
        'batch': batch_size,
        'imgsz': img_size,
        'project': project,
        'name': name,
        'patience': 20,  # Early stopping patience
        'save': True,
        'save_period': 10,  # Save model every 10 epochs
        'cache': True,  # Cache images for faster training
        'device': device,  # Use specified device
        'workers': 4,  # Number of worker threads
        'pretrained': True,
        'optimizer': 'AdamW',  # Optimizer
        'lr0': 0.001,  # Initial learning rate
        'lrf': 0.01,  # Final learning rate fraction
        'momentum': 0.937,
        'weight_decay': 0.0005,
        'warmup_epochs': 3.0,
        'warmup_momentum': 0.8,
        'warmup_bias_lr': 0.1,
        'box': 7.5,  # Box loss gain
        'cls': 0.5,  # Classification loss gain
        'dfl': 1.5,  # Distribution focal loss gain
        'cos_lr': True,  # Cosine learning rate scheduler
        'close_mosaic': 10,  # Disable mosaic augmentation for last 10 epochs
        'resume': False,  # Resume training from last checkpoint
        'amp': False  # Disable AMP to avoid CUDA NMS issues
    }

    # Start training
    results = model.train(**training_args)

    print("Training completed!")
    print(f"Results saved to: {results.save_dir}")

    # Save the best model
    best_model_path = os.path.join(results.save_dir, 'weights', 'best.pt')
    if os.path.exists(best_model_path):
        final_model_path = f"{name}_best.pt"
        os.rename(best_model_path, final_model_path)
        print(f"Best model saved as: {final_model_path}")

    return results

def evaluate_model(model_path: str, data_yaml: str):
    """
    Evaluate fine-tuned model on test set.

    Args:
        model_path: Path to trained model
        data_yaml: Path to dataset YAML
    """
    print("Evaluating model...")

    model = YOLO(model_path)
    results = model.val(data=data_yaml, split='test')

    print("Evaluation Results:")
    print(f"mAP50: {results.box.map50:.4f}")
    print(f"mAP50-95: {results.box.map:.4f}")
    print(f"Precision: {results.box.mp:.4f}")
    print(f"Recall: {results.box.mr:.4f}")

    return results

def prepare_dataset_structure(base_path: str):
    """
    Prepare dataset directory structure for YOLO training.

    Args:
        base_path: Base path for dataset
    """
    dirs = [
        'images/train',
        'images/val',
        'images/test',
        'labels/train',
        'labels/val',
        'labels/test'
    ]

    for dir_path in dirs:
        full_path = os.path.join(base_path, dir_path)
        os.makedirs(full_path, exist_ok=True)
        print(f"Created directory: {full_path}")

    print("Dataset structure prepared!")

def main():
    parser = argparse.ArgumentParser(description='Fine-tune YOLOv8x for waste detection')
    parser.add_argument('--dataset_path', type=str, required=True,
                       help='Path to waste detection dataset')
    parser.add_argument('--model_path', type=str, default='yolov8x.pt',
                       help='Path to pre-trained YOLO model')
    parser.add_argument('--epochs', type=int, default=100,
                       help='Number of training epochs')
    parser.add_argument('--batch_size', type=int, default=16,
                       help='Batch size for training')
    parser.add_argument('--img_size', type=int, default=640,
                       help='Image size for training')
    parser.add_argument('--output_dir', type=str, default='runs/train',
                       help='Output directory for results')
    parser.add_argument('--device', type=str, default=None,
                       help='Device to use for training (cuda/cpu/auto)')

    args = parser.parse_args()

    # Create timestamp for experiment
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    experiment_name = f"waste_detection_{timestamp}"

    # Prepare dataset
    print("Preparing dataset structure...")
    prepare_dataset_structure(args.dataset_path)

    # Create dataset YAML
    yaml_path = os.path.join(args.dataset_path, 'dataset.yaml')
    create_dataset_yaml(args.dataset_path, yaml_path)

    # Fine-tune model
    results = fine_tune_model(
        model_path=args.model_path,
        data_yaml=yaml_path,
        epochs=args.epochs,
        batch_size=args.batch_size,
        img_size=args.img_size,
        project=args.output_dir,
        name=experiment_name,
        device=args.device
    )

    # Evaluate model
    best_model_path = os.path.join(results.save_dir, 'weights', 'best.pt')
    if os.path.exists(best_model_path):
        evaluate_model(best_model_path, yaml_path)
    else:
        print("Best model not found, skipping evaluation")

if __name__ == "__main__":
    main()
