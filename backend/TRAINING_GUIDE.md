# Training a Custom Fashion Recommendation Model

## Overview

You can train a deep learning model to predict fashion styles from portraits. Here's a complete guide.

## Model Architecture Options

### Option 1: Transfer Learning (Recommended for Beginners)
- Use a pre-trained model (ResNet50, EfficientNet, or MobileNet)
- Fine-tune on fashion dataset
- Faster training, needs less data (~1000-5000 images)

### Option 2: Custom CNN
- Build from scratch
- More control but needs more data (~10,000+ images)
- Longer training time

### Option 3: Vision Transformer (ViT)
- State-of-the-art performance
- Needs significant data and compute

## Datasets - Where to Get Them

### 1. **Fashion Datasets (Public)**

#### DeepFashion Dataset
- **Link:** http://mmlab.ie.cuhk.edu.hk/projects/DeepFashion.html
- **Size:** 800,000+ images
- **Labels:** Category, attributes, landmarks
- **Best for:** Clothing classification

#### Fashion-MNIST
- **Link:** https://github.com/zalandoresearch/fashion-mnist
- **Size:** 70,000 images
- **Labels:** 10 clothing categories
- **Best for:** Quick prototyping

#### ModaNet
- **Link:** https://github.com/eBay/modanet
- **Size:** 55,000+ images
- **Labels:** 13 fashion categories with segmentation
- **Best for:** Detailed fashion analysis

#### Fashionpedia
- **Link:** https://fashionpedia.github.io/home/index.html
- **Size:** 48,000+ images
- **Labels:** 27 categories, 19 attributes
- **Best for:** Fine-grained fashion understanding

### 2. **Portrait/Face Datasets**

#### CelebA (Celebrity Faces)
- **Link:** http://mmlab.ie.cuhk.edu.hk/projects/CelebA.html
- **Size:** 200,000+ images
- **Labels:** 40 attributes (hair color, skin tone, etc.)
- **Best for:** Facial feature analysis

#### UTKFace
- **Link:** https://susanqq.github.io/UTKFace/
- **Size:** 20,000+ images
- **Labels:** Age, gender, ethnicity
- **Best for:** Demographic-based recommendations

#### FFHQ (Flickr-Faces-HQ)
- **Link:** https://github.com/NVlabs/ffhq-dataset
- **Size:** 70,000 high-quality images
- **Best for:** High-resolution face analysis

### 3. **Style/Aesthetic Datasets**

#### Pinterest Fashion Dataset
- **Link:** Can scrape using Pinterest API (with permission)
- **Labels:** User-curated style boards
- **Best for:** Real-world style preferences

#### Instagram Fashion
- **Link:** Use Instagram Graph API (requires approval)
- **Labels:** Hashtags, engagement
- **Best for:** Trending styles

### 4. **Create Your Own Dataset**

#### Web Scraping (Legal & Ethical)
```python
# Example: Scraping fashion images (respect robots.txt and terms of service)
from selenium import webdriver
from bs4 import BeautifulSoup
import requests

# Always check website's terms of service first!
# Consider using official APIs when available
```

#### Manual Curation
- Collect 500-1000 images per style category
- Label them manually
- Use tools like LabelImg or Roboflow

## Recommended Approach for RESTART London

### Step 1: Define Your Classes

```python
FASHION_STYLES = [
    "Quiet Luxury",
    "Dark Academia",
    "Avant-Garde Minimalist",
    "Neo-Romantic",
    "Urban Techwear",
    "Relaxed Tailoring",
    "Coastal Intellectual",
    "Contemporary Classic",
    "Bold Modernist",
    "Sophisticated Edge"
]
```

### Step 2: Collect Data

**Minimum Dataset Size:**
- 200-500 images per style (2,000-5,000 total) for transfer learning
- 1,000+ images per style (10,000+ total) for custom model

**Data Sources:**
1. Pinterest boards for each style
2. Instagram hashtags (#quietluxury, #darkacademia, etc.)
3. Fashion blogs and magazines
4. Stock photo sites (Unsplash, Pexels - check licenses)

### Step 3: Data Labeling

Use tools like:
- **Roboflow** (https://roboflow.com) - Free tier available
- **Label Studio** (https://labelstud.io) - Open source
- **CVAT** (https://cvat.org) - Open source

### Step 4: Training Script

I'll create a complete training script for you in the next file.

## Legal & Ethical Considerations

⚠️ **Important:**
1. **Copyright:** Only use images you have rights to use
2. **Privacy:** Don't use private photos without consent
3. **Bias:** Ensure diverse representation in your dataset
4. **Attribution:** Credit dataset creators
5. **Terms of Service:** Respect website scraping policies

## Quick Start Datasets (No Setup Required)

### For Prototyping:
1. **Fashion-MNIST** - Download instantly, good for testing
2. **DeepFashion (subset)** - Request access, widely used
3. **Your own photos** - Take 50-100 photos per style yourself

### For Production:
1. **DeepFashion (full)** - Comprehensive fashion dataset
2. **CelebA** - For facial feature analysis
3. **Custom curated dataset** - Best for your specific use case

## Next Steps

1. Choose your dataset source
2. Download/collect 2,000-5,000 images
3. Label them with fashion styles
4. Run the training script (I'll create this next)
5. Integrate trained model into backend

Would you like me to create:
1. A complete training script?
2. A data collection/scraping script?
3. A model evaluation notebook?
