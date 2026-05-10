# Lung Cancer Detection Web App

A web application to detect lung cancer and classify cancer types from MRI/CT scan images using Deep Learning.

## Project Structure

- `backend/`: FastAPI Python application.
- `frontend/`: Next.js React application.
- `venv/`: Python virtual environment.

## Setup Instructions

### 1. Backend Setup

1.  **Create Virtual Environment** (if not already created):
    ```bash
    python -m venv venv
    .\venv\Scripts\activate   # Windows
    # source venv/bin/activate # Mac/Linux
    ```

2.  **Install Dependencies**:
    ```bash
    pip install -r backend/requirements.txt
    ```

3.  **Generate Sample Data**:
    If you don't have real DICOM files, generate dummy ones for testing:
    ```bash
    python backend/generate_dummy_data.py
    ```
    This creates `sample_data/` with a `.dcm` and `.nii` file.

4.  **Run the Server**:
    ```bash
    cd backend
    uvicorn main:app --reload
    ```
    API is available at `http://localhost:8000`.

### 2. Frontend Setup

1.  **Install Dependencies**:
    ```bash
    cd frontend
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    App is available at `http://localhost:3000`.

## Features
- **Upload Scan**: Drag & drop DICOM (dcm) or NIfTI (nii) files.
- **Analysis**: Backend processes the 3D volume (mocked currently, pending ML model integration).
- **Results**: Displays diagnosis and confidence score.

## Medical Disclaimer
**Experimental Software**: Not for clinical use.
