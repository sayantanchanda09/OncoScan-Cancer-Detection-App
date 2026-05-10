import os
import sys
import subprocess
import zipfile

def setup_kaggle():
    """
    Checks for kaggle.json and installs kaggle CLI if missing.
    """
    try:
        import kaggle
    except ImportError:
        print("Installing Kaggle CLI...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "kaggle"])
        import kaggle

    # Check for credentials
    home = os.path.expanduser("~")
    kaggle_path = os.path.join(home, ".kaggle", "kaggle.json")
    
    if not os.path.exists(kaggle_path):
        print("\n" + "!"*50)
        print("CRITICAL: kaggle.json NOT FOUND")
        print(f"Please place your kaggle.json file in: {os.path.dirname(kaggle_path)}")
        print("You can download this from your Kaggle Account Settings (API section).")
        print("!"*50 + "\n")
        return False
    return True

def download_dataset(dataset_slug, target_dir):
    """
    Downloads and extracts a Kaggle dataset.
    """
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)

    print(f"Downloading {dataset_slug} to {target_dir}...")
    try:
        # Using subprocess to call kaggle cli to avoid direct API complexities in script
        subprocess.check_call([
            "kaggle", "datasets", "download", "-d", dataset_slug, "-p", target_dir
        ])
        
        # Extract
        for item in os.listdir(target_dir):
            if item.endswith(".zip"):
                zip_path = os.path.join(target_dir, item)
                print(f"Extracting {item}...")
                with zipfile.ZipFile(zip_path, 'r') as zip_ref:
                    zip_ref.extractall(target_dir)
                os.remove(zip_path)
        print("Success.")
        return True
    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == "__main__":
    if setup_kaggle():
        # Using a reliable, smaller CT scan dataset for initial integration
        # IQ-OTH/NCCD is very high quality for lung cancer
        download_dataset("adityamartandampudi/iqothnccd-lung-cancer-dataset", "data/real/iq-oth-nccd")
        
        # Optional: Chest X-Ray for variety
        # download_dataset("paultimothymooney/chest-xray-pneumonia", "data/real/xray")
