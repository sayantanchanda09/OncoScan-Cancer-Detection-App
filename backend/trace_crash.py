import numpy as np
import scipy.ndimage
from tensorflow.keras.models import load_model
import glob
import pydicom

def process_ml_volume(volume):
    if len(volume.shape) == 2:
        volume = np.stack([volume] * 28, axis=-1)
        
    factors = [
        28.0 / volume.shape[0],
        28.0 / volume.shape[1],
        28.0 / volume.shape[2]
    ]
    volume = scipy.ndimage.zoom(volume, factors, order=1)
    
    v_min, v_max = volume.min(), volume.max()
    if v_max > v_min:
        volume = (volume - v_min) / (v_max - v_min)
    else:
        volume = np.zeros_like(volume)
        
    return np.expand_dims(np.expand_dims(volume, axis=-1), axis=0).astype(np.float32)

print("Loading model...")
model = load_model("lung_cancer_model.h5")
print("Model loaded.")

dcm_files = glob.glob("sample_data/*.dcm")
file_path = dcm_files[0]
print(f"Testing with file: {file_path}")

ds = pydicom.dcmread(file_path)
pixel_array = ds.pixel_array

try:
    processed = process_ml_volume(pixel_array)
    res = model.predict(processed, verbose=0)
    prob = float(res[0][0])
    print(f"Prediction: {prob}")
except Exception as e:
    import traceback
    traceback.print_exc()
