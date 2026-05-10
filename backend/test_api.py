import requests
import glob
import os

url = "http://localhost:8000/predict"

# Get a valid .dcm file
dcm_files = glob.glob("sample_data/*.dcm")
if not dcm_files:
    print("No .dcm files found for testing.")
    exit(1)

file_path = dcm_files[0]
print(f"Testing with file: {file_path}")

basename = os.path.basename(file_path)

with open(file_path, 'rb') as f:
    files = {'file': (basename, f, 'application/dicom')}
    response = requests.post(url, files=files)

print(f"Status Code: {response.status_code}")
if response.status_code == 200:
    data = response.json()
    print(f"Filename: {data.get('filename')}")
    print(f"Prediction: {data.get('prediction')}")
    preview = data.get('image_preview')
    if preview and preview.startswith("data:image/png;base64,"):
        print("Image Preview: [VALID BASE64 STRING]")
    else:
        print("Image Preview: [MISSING OR INVALID]")
else:
    print(f"Error: {response.text}")
