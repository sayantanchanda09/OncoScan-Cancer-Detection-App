# Task List

- [ ] **Research & Setup**
    - [ ] Choose and download a dataset (e.g., LUNA16, LIDC-IDRI).
    - [/] Initialize Git repository and project structure.
    - [/] Set up Python virtual environment and install dependencies (TensorFlow/PyTorch, FastAPI, etc.).

- [ ] **Machine Learning Model**
    - [ ] **Data Preprocessing Script**: Write script to process DICOM/scan files into trainable images.
    - [ ] **Model Training**: Train a CNN (Convolutional Neural Network) model.
    - [ ] **Model Evaluation**: Generate accuracy/loss metrics and confusion matrix.
    - [ ] **Model Export**: Save the best trained model (e.g., `model.h5` or `model.pt`).

- [ ] **Backend Development**
    - [/] Setup FastAPI project.
    - [ ] Create `/predict` endpoint.
    - [ ] Implement image loading and preprocessing logic in backend.
    - [ ] Load the trained model and run inference on uploaded images.
    - [ ] Return JSON results.

- [ ] **Frontend Development**
    - [ ] Initialize Next.js app.
    - [ ] Design comprehensive UI with TailwindCSS.
    - [ ] Create Drag & Drop file upload component.
    - [ ] Implement API integration to send file to backend and display result.

- [ ] **Integration & Polish**
    - [ ] Connect Frontend to Backend.
    - [ ] Add loading animations and error handling.
    - [ ] Write `README.md` with instructions.
