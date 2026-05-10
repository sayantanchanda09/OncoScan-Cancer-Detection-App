# Walkthrough: Lung Cancer Detection Web App

I have finished setting up the complete application structure for you. Here is a guided tour of what has been built.

## 1. Project Overview

The project is divided into two main parts:
- **Backend (`/backend`)**: A FastAPI server that handles image processing and runs the AI model (simulated for now, with scripts to train a real one).
- **Frontend (`/frontend`)**: A modern Next.js + TailwindCSS web interface for uploading scans.

## 2. Key Features Implemented

### 🧠 Machine Learning Pipeline
- **`backend/preprocess.py`**: Can load **DICOM** and **NIfTI** files, normalize them, and resize them for the AI.
- **`backend/train.py`**: A complete script to train a **3D CNN (Convolutional Neural Network)** using TensorFlow. It includes a mock data generator so you can run it immediately without downloading 50GB of data.
- **`backend/evaluate.py`**: Calculates accuracy and confusion matrices.

### 🔌 Backend API
- **`backend/main.py`**: The API server. It currently accepts uploads and returns a "Malignant/Benign" prediction (mocked until you train the model).

### 💻 Frontend UI
- **Drag & Drop Upload**: A polished component in `frontend/components/UploadArea.tsx`.
- **Analysis Dashboard**: Displays the diagnosis, confidence score, and a "processing" animation.

## 3. How to Run It

### Step 1: Initialize Backend
Open a terminal in the project root:

```powershell
# Activate the virtual environment
.\venv\Scripts\activate

# Update dependencies (I added scipy/sklearn late)
pip install -r backend/requirements.txt

# Generate some dummy medical scans for testing
python backend/generate_dummy_data.py

# Start the Server
cd backend
uvicorn main:app --reload
```
*The backend is now running at `http://localhost:8000`.*

### Step 2: Start Frontend
Open a **new** terminal:

```powershell
cd frontend
npm run dev
```
*The app is now running at `http://localhost:3000`.*

## 4. Testing
1. Go to `http://localhost:3000`.
2. Drag and drop the `dummy_lung_ct.dcm` file (generated in `backend/sample_data/`) into the upload area.
3. Watch the analysis happen!
