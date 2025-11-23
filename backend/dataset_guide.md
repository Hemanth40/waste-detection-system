# Waste Detection Dataset Preparation Guide

This guide explains how to prepare a dataset for fine-tuning the YOLOv8x model for waste detection.

## Dataset Structure

Your dataset should follow this structure:

```
waste_dataset/
├── images/
│   ├── train/
│   ├── val/
│   └── test/
├── labels/
│   ├── train/
│   ├── val/
│   └── test/
└── dataset.yaml
```

## Step 1: Collect Images

Collect images containing waste items from the following categories:

### Plastic Waste (15 classes)
- plastic_bottle
- plastic_cup
- plastic_bag
- food_container_plastic
- shampoo_bottle
- detergent_bottle
- toothpaste_tube
- straw
- plastic_spoon
- plastic_lid
- plastic_tray
- cling_film
- disposable_plate
- broken_plastic
- bottle_cap_plastic

### Metal Waste (10 classes)
- metal_can
- soda_can
- tin_can
- aluminum_foil
- aerosol_can
- bottle_cap_metal
- metal_lid
- spray_can
- food_can
- metal_jar

### Paper & Cardboard Waste (10 classes)
- cardboard_box
- paper_cup
- tissue_paper
- newspaper
- magazine
- paper_bag
- carton
- notebook
- paper_plate
- cardboard_tube

### Organic / Food Waste (10 classes)
- food_scraps
- fruit_peel
- vegetable_peel
- eggshell
- coffee_grounds
- tea_bag
- bread_slice
- leftover_food
- cooked_meat
- bones

### Glass Waste (5 classes)
- glass_bottle
- glass_jar
- broken_glass
- light_bulb
- mirror_fragment

## Step 2: Annotate Images

Use a tool like LabelImg, Roboflow, or CVAT to annotate your images. For each image, create bounding boxes around waste items and assign the appropriate class label.

### YOLO Format
Each annotation file should be a .txt file with the same name as the corresponding image:

```
class_id x_center y_center width height
```

Where:
- class_id: Integer from 0-49 (see dataset.yaml for mapping)
- x_center, y_center: Normalized center coordinates (0-1)
- width, height: Normalized dimensions (0-1)

Example:
```
0 0.5 0.5 0.2 0.3
15 0.3 0.7 0.1 0.2
```

## Step 3: Split Dataset

Split your annotated images into train/val/test sets:
- Train: 70-80%
- Val: 10-15%
- Test: 10-15%

## Step 4: Dataset Sources

### Recommended Datasets:
1. **TrashNet** - Small dataset with 6 classes
2. **TACO (Trash Annotations in Context)** - Large dataset with various waste items
3. **Custom Collection** - Take photos of waste items in different environments

### Download Links:
- TrashNet: https://github.com/garythung/trashnet
- TACO: https://github.com/pedropro/TACO

## Step 5: Data Augmentation

YOLOv8 automatically applies augmentations, but you can enhance your dataset by:
- Taking photos from different angles
- Varying lighting conditions
- Including cluttered scenes
- Different backgrounds

## Step 6: Quality Check

Before training:
- Verify annotation accuracy
- Check class distribution balance
- Ensure proper YOLO format
- Validate image-label correspondence

## Step 7: Training

Once your dataset is ready, run the fine-tuning script:

```bash
cd backend
python fine_tune.py --dataset_path /path/to/your/dataset --epochs 100 --batch_size 16
```

## Tips for Better Performance

1. **Class Balance**: Ensure roughly equal number of samples per class
2. **Image Quality**: Use high-resolution, well-lit images
3. **Diverse Scenes**: Include waste in various environments (kitchen, street, office)
4. **Occlusion**: Include partially hidden objects
5. **Scale Variation**: Include objects at different distances
6. **Background Variation**: Different backgrounds and lighting

## Expected Dataset Size

For good performance, aim for:
- At least 100-200 images per class
- Total: 5,000-10,000 images minimum
- More data generally leads to better performance

## Troubleshooting

- **Low mAP**: Check annotation quality and class balance
- **Overfitting**: Increase data augmentation or reduce epochs
- **Poor recall**: Add more training data or adjust confidence threshold
- **Class confusion**: Review similar classes and ensure clear distinctions
