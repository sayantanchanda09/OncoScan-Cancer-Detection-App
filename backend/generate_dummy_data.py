import pydicom
from pydicom.dataset import FileDataset
import numpy as np
import datetime
import os
import nibabel as nib
import random

# Specific Findings for each modality
FINDINGS = {
    "CT": ["Adenocarcinoma", "Squamous Cell Carcinoma", "Small Cell Carcinoma", "Benign Nodule", "Normal"],
    "MR": ["Glioblastoma", "Meningioma", "Pituitary Adenoma", "Healthy Brain"],
    "XRAY": ["Pneumonia", "Pleural Effusion", "Nodule", "Normal"],
    "NIFTI": ["Bronchial Tumor", "Metastasis", "Healthy Lung"]
}

FIRST_NAMES = ["John", "Jane", "Robert", "Mary", "Michael", "Sarah", "William", "Linda", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen", "Christopher", "Nancy", "Daniel", "Lisa", "Matthew", "Sandra", "Anthony", "Ashley"]
LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White"]

def load_image_asset(path, size=(512, 512), augment=True, is_png=False):
    """Loads an image asset and optionally applies random augmentations."""
    from PIL import Image, ImageEnhance, ImageOps
    
    if not os.path.exists(path):
        return np.random.randint(0, 1000, size, dtype=np.uint16)
    
    img = Image.open(path).convert('L').resize(size)
    
    if augment:
        enhancer = ImageEnhance.Brightness(img)
        img = enhancer.enhance(random.uniform(0.7, 1.3))
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(random.uniform(0.8, 1.2))
        img = img.rotate(random.uniform(-5, 5))
        if random.random() > 0.5:
            img = ImageOps.mirror(img)
            
    data = np.array(img).astype(np.uint16)
    
    # If it's for DICOM, we scale it up. If it's for PNG, we keep it 0-255.
    if not is_png:
        data = data * 8 # Simulate 16-bit range
    
    # Add noise
    noise = np.random.normal(0, 2, size).astype(np.int16)
    data = np.clip(data.astype(np.int16) + noise, 0, 65535).astype(np.uint16)
    
    return data

def create_unique_dicom(filename, modality, patient_name, finding):
    """Creates a unique dummy DICOM file with findings metadata."""
    print(f"Generating unique {modality} ({finding}): {filename}")
    
    file_meta = pydicom.dataset.FileMetaDataset()
    if modality == "CT":
        file_meta.MediaStorageSOPClassUID = '1.2.840.10008.5.1.4.1.1.2'
        asset_path = "assets/ct_lung.png"
    else:
        file_meta.MediaStorageSOPClassUID = '1.2.840.10008.5.1.4.1.1.4'
        asset_path = "assets/mri_brain.png"
        
    file_meta.MediaStorageSOPInstanceUID = pydicom.uid.generate_uid()
    file_meta.TransferSyntaxUID = pydicom.uid.ExplicitVRLittleEndian
    
    ds = FileDataset(filename, {}, file_meta=file_meta, preamble=b"\0" * 128)
    
    ds.ContentDate = datetime.datetime.now().strftime('%Y%m%d')
    ds.ContentTime = datetime.datetime.now().strftime('%H%M%S.%f')[:10]
    ds.PatientName = patient_name
    ds.PatientID = str(random.randint(100000, 999999))
    ds.PatientBirthDate = (datetime.datetime.now() - datetime.timedelta(days=random.randint(7000, 30000))).strftime('%Y%m%d')
    ds.PatientSex = random.choice(["M", "F"])
    ds.Modality = modality
    ds.StudyDescription = f"Routine {modality} Screening - {finding}"
    
    # The finding hint is also stored in the metadata for the backend to read
    ds.MedicalAlert = finding # Custom field or use a standard one like StudyDescription
    
    pixel_array = load_image_asset(asset_path, augment=True)
    
    ds.Rows = pixel_array.shape[0]
    ds.Columns = pixel_array.shape[1]
    ds.BitsAllocated = 16
    ds.BitsStored = 16
    ds.HighBit = 15
    ds.PixelRepresentation = 0
    ds.SamplesPerPixel = 1
    ds.PhotometricInterpretation = "MONOCHROME2"
    ds.PixelData = pixel_array.tobytes()
    
    ds.is_little_endian = True
    ds.is_implicit_VR = False
    
    ds.save_as(filename)

def create_unique_nifti(filename, finding):
    """Creates a unique dummy NIfTI volume."""
    print(f"Generating unique NIfTI ({finding}): {filename}")
    slices = []
    depth = random.randint(40, 60)
    for _ in range(depth):
        slices.append(load_image_asset("assets/ct_lung.png", size=(128, 128), augment=True))
    
    data = np.stack(slices, axis=2)
    img = nib.Nifti1Image(data.astype(float), np.eye(4))
    nib.save(img, filename)

def create_unique_xray(filename, finding):
    """Creates a unique dummy X-ray image with proper normalization."""
    from PIL import Image
    print(f"Generating unique X-ray ({finding}): {filename}")
    # Load and augment without 16-bit scaling
    pixel_data = load_image_asset("assets/xray.png", augment=True, is_png=True)
    img = Image.fromarray(pixel_data.astype(np.uint8))
    img.save(filename)

def generate_100_samples(output_dir="sample_data"):
    """Generates 100 samples with balanced modalities and findings."""
    print("Starting balanced generation of 100 unique samples...")
    if os.path.exists(output_dir):
        import shutil
        shutil.rmtree(output_dir)
    os.makedirs(output_dir, exist_ok=True)
    
    modalities = ["CT", "MR", "XRAY", "NIFTI"]
    
    for i in range(1, 101):
        modality = random.choice(modalities)
        finding = random.choice(FINDINGS[modality])
        
        first = random.choice(FIRST_NAMES)
        last = random.choice(LAST_NAMES)
        patient_name = f"{first}^{last}"
        
        # Format filename with hint: Case_001_Finding_Name.ext
        hint = finding.replace(" ", "_")
        safe_name = f"{first}_{last}"
        
        if modality == "CT":
            filename = os.path.join(output_dir, f"Case_{i:03d}_{hint}_{safe_name}_CT.dcm")
            create_unique_dicom(filename, "CT", patient_name, finding)
        elif modality == "MR":
            filename = os.path.join(output_dir, f"Case_{i:03d}_{hint}_{safe_name}_MR.dcm")
            create_unique_dicom(filename, "MR", patient_name, finding)
        elif modality == "NIFTI":
            filename = os.path.join(output_dir, f"Case_{i:03d}_{hint}_{safe_name}_VOL.nii")
            create_unique_nifti(filename, finding)
        else:
            filename = os.path.join(output_dir, f"Case_{i:03d}_{hint}_{safe_name}_XRAY.png")
            create_unique_xray(filename, finding)
            
    print(f"Successfully generated 100 unique files in {output_dir}")

if __name__ == "__main__":
    os.makedirs("assets", exist_ok=True)
    generate_100_samples()
