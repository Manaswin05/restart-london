"""
Fashion Style Classification Model Training Script
Uses transfer learning with ResNet50 for fashion style prediction
"""

import os
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.applications import ResNet50
from tensorflow.keras.preprocessing.image import ImageDataGenerator
import matplotlib.pyplot as plt

# Fashion style categories
FASHION_STYLES = [
    "Quiet_Luxury",
    "Dark_Academia",
    "Avant_Garde_Minimalist",
    "Neo_Romantic",
    "Urban_Techwear",
    "Relaxed_Tailoring",
    "Coastal_Intellectual",
    "Contemporary_Classic",
    "Bold_Modernist",
    "Sophisticated_Edge"
]

# Hyperparameters
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 50
LEARNING_RATE = 0.0001

# Dataset structure should be:
# dataset/
#   train/
#     Quiet_Luxury/
#       image1.jpg
#       image2.jpg
#     Dark_Academia/
#       image1.jpg
#     ...
#   validation/
#     Quiet_Luxury/
#     Dark_Academia/
#     ...

def create_model(num_classes):
    """Create transfer learning model using ResNet50."""
    
    # Load pre-trained ResNet50 (without top classification layer)
    base_model = ResNet50(
        weights='imagenet',
        include_top=False,
        input_shape=(IMG_SIZE, IMG_SIZE, 3)
    )
    
    # Freeze base model layers initially
    base_model.trainable = False
    
    # Add custom classification head
    inputs = keras.Input(shape=(IMG_SIZE, IMG_SIZE, 3))
    
    # Preprocessing
    x = keras.applications.resnet50.preprocess_input(inputs)
    
    # Base model
    x = base_model(x, training=False)
    
    # Global average pooling
    x = layers.GlobalAveragePooling2D()(x)
    
    # Dense layers
    x = layers.Dense(512, activation='relu')(x)
    x = layers.Dropout(0.5)(x)
    x = layers.Dense(256, activation='relu')(x)
    x = layers.Dropout(0.3)(x)
    
    # Output layer
    outputs = layers.Dense(num_classes, activation='softmax')(x)
    
    model = keras.Model(inputs, outputs)
    
    return model, base_model


def create_data_generators(train_dir, val_dir):
    """Create data generators with augmentation."""
    
    # Training data augmentation
    train_datagen = ImageDataGenerator(
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        horizontal_flip=True,
        zoom_range=0.2,
        brightness_range=[0.8, 1.2],
        fill_mode='nearest'
    )
    
    # Validation data (no augmentation)
    val_datagen = ImageDataGenerator()
    
    # Load training data
    train_generator = train_datagen.flow_from_directory(
        train_dir,
        target_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        shuffle=True
    )
    
    # Load validation data
    val_generator = val_datagen.flow_from_directory(
        val_dir,
        target_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        shuffle=False
    )
    
    return train_generator, val_generator


def train_model(train_dir='dataset/train', val_dir='dataset/validation'):
    """Train the fashion style classification model."""
    
    print("=" * 60)
    print("RESTART London Fashion Style Classifier Training")
    print("=" * 60)
    
    # Create data generators
    print("\n[1/5] Loading dataset...")
    train_gen, val_gen = create_data_generators(train_dir, val_dir)
    
    num_classes = len(train_gen.class_indices)
    print(f"Found {num_classes} classes: {list(train_gen.class_indices.keys())}")
    print(f"Training samples: {train_gen.samples}")
    print(f"Validation samples: {val_gen.samples}")
    
    # Create model
    print("\n[2/5] Building model...")
    model, base_model = create_model(num_classes)
    
    # Compile model
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=LEARNING_RATE),
        loss='categorical_crossentropy',
        metrics=['accuracy', keras.metrics.TopKCategoricalAccuracy(k=3, name='top_3_accuracy')]
    )
    
    print(model.summary())
    
    # Callbacks
    callbacks = [
        keras.callbacks.ModelCheckpoint(
            'models/fashion_model_best.h5',
            monitor='val_accuracy',
            save_best_only=True,
            verbose=1
        ),
        keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True,
            verbose=1
        ),
        keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=5,
            min_lr=1e-7,
            verbose=1
        ),
        keras.callbacks.TensorBoard(
            log_dir='logs',
            histogram_freq=1
        )
    ]
    
    # Create models directory
    os.makedirs('models', exist_ok=True)
    
    # Phase 1: Train only the top layers
    print("\n[3/5] Training phase 1: Top layers only...")
    history1 = model.fit(
        train_gen,
        validation_data=val_gen,
        epochs=20,
        callbacks=callbacks,
        verbose=1
    )
    
    # Phase 2: Fine-tune the entire model
    print("\n[4/5] Training phase 2: Fine-tuning entire model...")
    base_model.trainable = True
    
    # Recompile with lower learning rate
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=LEARNING_RATE / 10),
        loss='categorical_crossentropy',
        metrics=['accuracy', keras.metrics.TopKCategoricalAccuracy(k=3, name='top_3_accuracy')]
    )
    
    history2 = model.fit(
        train_gen,
        validation_data=val_gen,
        epochs=EPOCHS - 20,
        initial_epoch=20,
        callbacks=callbacks,
        verbose=1
    )
    
    # Save final model
    print("\n[5/5] Saving final model...")
    model.save('models/fashion_model_final.h5')
    
    # Save class indices
    import json
    with open('models/class_indices.json', 'w') as f:
        json.dump(train_gen.class_indices, f)
    
    print("\n✓ Training complete!")
    print(f"Best model saved to: models/fashion_model_best.h5")
    print(f"Final model saved to: models/fashion_model_final.h5")
    
    # Plot training history
    plot_training_history(history1, history2)
    
    return model


def plot_training_history(history1, history2):
    """Plot training and validation metrics."""
    
    # Combine histories
    acc = history1.history['accuracy'] + history2.history['accuracy']
    val_acc = history1.history['val_accuracy'] + history2.history['val_accuracy']
    loss = history1.history['loss'] + history2.history['loss']
    val_loss = history1.history['val_loss'] + history2.history['val_loss']
    
    epochs_range = range(len(acc))
    
    plt.figure(figsize=(12, 4))
    
    # Accuracy plot
    plt.subplot(1, 2, 1)
    plt.plot(epochs_range, acc, label='Training Accuracy')
    plt.plot(epochs_range, val_acc, label='Validation Accuracy')
    plt.axvline(x=20, color='r', linestyle='--', label='Fine-tuning starts')
    plt.legend(loc='lower right')
    plt.title('Training and Validation Accuracy')
    plt.xlabel('Epoch')
    plt.ylabel('Accuracy')
    
    # Loss plot
    plt.subplot(1, 2, 2)
    plt.plot(epochs_range, loss, label='Training Loss')
    plt.plot(epochs_range, val_loss, label='Validation Loss')
    plt.axvline(x=20, color='r', linestyle='--', label='Fine-tuning starts')
    plt.legend(loc='upper right')
    plt.title('Training and Validation Loss')
    plt.xlabel('Epoch')
    plt.ylabel('Loss')
    
    plt.tight_layout()
    plt.savefig('models/training_history.png')
    print("\n✓ Training history plot saved to: models/training_history.png")


if __name__ == "__main__":
    # Check if dataset exists
    if not os.path.exists('dataset/train'):
        print("ERROR: Dataset not found!")
        print("\nPlease organize your dataset as follows:")
        print("dataset/")
        print("  train/")
        print("    Quiet_Luxury/")
        print("      image1.jpg")
        print("      image2.jpg")
        print("    Dark_Academia/")
        print("      image1.jpg")
        print("    ...")
        print("  validation/")
        print("    Quiet_Luxury/")
        print("    Dark_Academia/")
        print("    ...")
        print("\nSee TRAINING_GUIDE.md for dataset sources.")
    else:
        # Train the model
        model = train_model()
