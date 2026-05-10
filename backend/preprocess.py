import numpy as np
import pydicom
import nibabel as nib
import os
from scipy import ndimage

def load_scan(path):
    """
    Loads a scan from a file path.
    Supports .dcm (folder or single file) and .nii/.nii.gz
    """
    if path.endswith('.nii') or path.endswith('.nii.gz'):
        img = nib.load(path)
        return img.get_fdata()
    
    elif path.endswith('.dcm'):
        # If it's a single DICOM file
        ds = pydicom.dcmread(path)
        return ds.pixel_array
    
    elif os.path.isdir(path):
        # If it's a directory of DICOM slices (common in datasets)
        slices = [pydicom.dcmread(os.path.join(path, s)) for s in os.listdir(path) if s.endswith('.dcm')]
        slices.sort(key=lambda x: float(x.ImagePositionPatient[2]))
        
        # Verify slice thickness (optional)
        try:
            slice_thickness = np.abs(slices[0].ImagePositionPatient[2] - slices[1].ImagePositionPatient[2])
        except:
            slice_thickness = np.abs(slices[0].SliceLocation - slices[1].SliceLocation)
            
        return np.stack([s.pixel_array for s in slices])
    
    else:
        raise ValueError("Unsupported file format")

def normalize(volume):
    """
    Normalize the volume values.
    For CT scans, values are in Hounsfield Units (HU).
    Air is -1000, Bone is +400.
    We clip to a range useful for lungs (e.g., -1000 to 400) and scale to 0-1.
    """
    min_bound = -1000.0
    max_bound = 400.0
    
    volume = (volume - min_bound) / (max_bound - min_bound)
    volume[volume < 0] = 0
    volume[volume > 1] = 1
    return volume

def resize_volume(img, desired_depth=64, desired_width=128, desired_height=128):
    """
    Resize the 3D volume to a standard size for the Neural Network.
    """
    current_depth = img.shape[-1]
    current_width = img.shape[0]
    current_height = img.shape[1]
    
    depth = current_depth / desired_depth
    width = current_width / desired_width
    height = current_height / desired_height
    
    depth_factor = 1 / depth
    width_factor = 1 / width
    height_factor = 1 / height
    
    # Rotation might be needed depending on axis, here we assume (W, H, D)
    img = ndimage.zoom(img, (width_factor, height_factor, depth_factor), order=1)
    return img

def process_scan(path):
    """Full pipeline: Load -> Normalize -> Resize"""
    volume = load_scan(path)
    volume = normalize(volume)
    # Check shape to decide axis for resizing
    # Ideally standardizing orientation is needed here too
    volume = resize_volume(volume)
    return volume
