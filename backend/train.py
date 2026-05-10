import os
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models, optimizers
import medmnist
from medmnist import NoduleMNIST3D

def get_model(width=28, height=28, depth=28):
    """Build a 3D Convolutional Neural Network for NoduleMNIST3D (28x28x28)."""
    inputs = layers.Input((width, height, depth, 1))

    x = layers.Conv3D(filters=32, kernel_size=3, activation="relu", padding="same")(inputs)
    x = layers.MaxPool3D(pool_size=2)(x)
    x = layers.BatchNormalization()(x)

    x = layers.Conv3D(filters=64, kernel_size=3, activation="relu", padding="same")(x)
    x = layers.MaxPool3D(pool_size=2)(x)
    x = layers.BatchNormalization()(x)

    x = layers.Conv3D(filters=128, kernel_size=3, activation="relu", padding="same")(x)
    x = layers.MaxPool3D(pool_size=2)(x)
    x = layers.BatchNormalization()(x)

    x = layers.GlobalAveragePooling3D()(x)
    x = layers.Dense(units=256, activation="relu")(x)
    x = layers.Dropout(0.3)(x)

    # NoduleMNIST3D does binary classification (benign/malignant)
    outputs = layers.Dense(units=1, activation="sigmoid")(x)

    model = models.Model(inputs, outputs, name="3d_cnn_nodulemnist")
    return model

def train_model():
    print("Loading NoduleMNIST3D dataset...")
    
    # Download datasets
    train_dataset = NoduleMNIST3D(split="train", download=True)
    val_dataset = NoduleMNIST3D(split="val", download=True)
    test_dataset = NoduleMNIST3D(split="test", download=True)

    # Convert to Numpy arrays
    x_train, y_train = train_dataset.imgs, train_dataset.labels
    x_val, y_val = val_dataset.imgs, val_dataset.labels
    x_test, y_test = test_dataset.imgs, test_dataset.labels

    # NoduleMNIST3D returns imgs shaped as (N, 28, 28, 28). We add a channel dimension and normalize.
    x_train = np.expand_dims(x_train, axis=-1).astype(np.float32) / 255.0
    x_val = np.expand_dims(x_val, axis=-1).astype(np.float32) / 255.0
    x_test = np.expand_dims(x_test, axis=-1).astype(np.float32) / 255.0

    print(f"Train shapes: x={x_train.shape}, y={y_train.shape}")
    print(f"Val shapes: x={x_val.shape}, y={y_val.shape}")
    print(f"Test shapes: x={x_test.shape}, y={y_test.shape}")

    print("Initializing Model...")
    model = get_model(width=28, height=28, depth=28)
    model.compile(
        loss="binary_crossentropy",
        optimizer=optimizers.Adam(learning_rate=0.001),
        metrics=["accuracy"],
    )
    model.summary()

    # Train
    print("Starting Training (running 5 epochs for integration)...")
    history = model.fit(
        x_train, 
        y_train,
        validation_data=(x_val, y_val),
        epochs=5,
        batch_size=32
    )

    # Evaluate
    print("Evaluating on test set...")
    test_loss, test_acc = model.evaluate(x_test, y_test)
    print(f"Test Accuracy: {test_acc:.4f}")

    # Save 
    model.save("lung_cancer_model.h5")
    print("Model saved to lung_cancer_model.h5")

if __name__ == "__main__":
    train_model()
