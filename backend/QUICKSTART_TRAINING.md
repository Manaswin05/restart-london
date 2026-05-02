# Quick Start: Train Your Own Fashion Model

## Step-by-Step Guide

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements_training.txt
```

### 2. Get Dataset

#### Option A: Use Fashion-MNIST (Quick Test)
```python
# Download Fashion-MNIST for quick testing
import tensorflow as tf
(x_train, y_train), (x_test, y_test) = tf.keras.datasets.fashion_mnist.load_data()
```

#### Option B: Download DeepFashion
1. Go to: http://mmlab.ie.cuhk.edu.hk/projects/DeepFashion.html
2. Request access (usually approved within 24 hours)
3. Download the dataset
4. Extract to `backend/dataset/`

#### Option C: Collect Your Own (Recommended for RESTART)
```bash
# Create dataset structure
mkdir -p dataset/train dataset/validation

# For each style, create folders:
mkdir -p dataset/train/Quiet_Luxury
mkdir -p dataset/train/Dark_Academia
mkdir -p dataset/train/Urban_Techwear
# ... etc

# Add 200-500 images per style
```

**Where to get images:**
- Pinterest (search "quiet luxury fashion", "dark academia outfit", etc.)
- Instagram hashtags (#quietluxury, #darkacademia)
- Unsplash/Pexels (free stock photos)
- Fashion blogs and magazines

### 3. Organize Dataset

Your folder structure should look like:

```
backend/
  dataset/
    train/
      Quiet_Luxury/
        img001.jpg
        img002.jpg
        ...
      Dark_Academia/
        img001.jpg
        img002.jpg
        ...
      Urban_Techwear/
        ...
    validation/
      Quiet_Luxury/
        img001.jpg
        ...
      Dark_Academia/
        ...
```

**Split ratio:** 80% train, 20% validation

### 4. Train the Model

```bash
python train_model.py
```

This will:
- Load your dataset
- Train using transfer learning (ResNet50)
- Save the best model to `models/fashion_model_best.h5`
- Generate training plots

**Training time:**
- CPU: 2-4 hours (2,000 images)
- GPU: 20-40 minutes (2,000 images)

### 5. Use the Trained Model

Replace `app.py` with `app_with_model.py`:

```bash
# Rename files
mv app.py app_fallback.py
mv app_with_model.py app.py

# Run backend with trained model
python app.py
```

### 6. Test It

```bash
# In another terminal, start frontend
cd ..
npm run dev

# Visit http://localhost:3000/ai-stylist
# Upload a photo and see your model's predictions!
```

## Expected Results

With a well-trained model:
- **Accuracy:** 70-85% on validation set
- **Top-3 Accuracy:** 90-95%
- **Inference time:** <100ms per image

## Troubleshooting

### "Not enough data"
- Need minimum 200 images per class
- Use data augmentation (already included in training script)

### "Model not learning"
- Check if images are correctly labeled
- Ensure diverse images per class
- Try training for more epochs

### "Out of memory"
- Reduce batch size: `BATCH_SIZE = 16` in `train_model.py`
- Use smaller image size: `IMG_SIZE = 128`

### "Model overfitting"
- Add more training data
- Increase dropout rates
- Use more data augmentation

## Advanced: Improve Your Model

### 1. Collect More Data
- Aim for 500-1000 images per style
- Ensure diversity (different people, lighting, angles)

### 2. Try Different Architectures
```python
# In train_model.py, replace ResNet50 with:
from tensorflow.keras.applications import EfficientNetB0
base_model = EfficientNetB0(weights='imagenet', include_top=False)
```

### 3. Use Ensemble
Train multiple models and average predictions

### 4. Add Attributes
Predict multiple attributes (color palette, occasion, season)

## Next Steps

1. **Collect 2,000-5,000 images** (200-500 per style)
2. **Label them** using folders
3. **Train the model** (2-4 hours)
4. **Integrate** into your backend
5. **Deploy** to production

## Resources

- **TensorFlow Tutorials:** https://www.tensorflow.org/tutorials
- **Transfer Learning Guide:** https://keras.io/guides/transfer_learning/
- **Dataset Labeling:** https://roboflow.com
- **Model Optimization:** https://www.tensorflow.org/model_optimization

Good luck training! 🚀
