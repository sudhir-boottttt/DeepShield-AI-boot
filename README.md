# DeepShield AI

DeepShield AI is a production-style M.Tech final year project for deepfake forensics. It combines a modern React dashboard, FastAPI backend, JWT authentication, role-based admin controls, explainable AI reports, training scripts, evaluation tooling, Docker deployment, and research documentation.

## Live Demo

- Frontend demo: [https://frontend-three-rho-74.vercel.app](https://frontend-three-rho-74.vercel.app)
- Backend API: [https://backend-kohl-psi-52.vercel.app](https://backend-kohl-psi-52.vercel.app)
- GitHub repository: [https://github.com/sudhir-boottttt/DeepShield-AI-boot.git](https://github.com/sudhir-boottttt/DeepShield-AI-boot.git)

Note: the frontend is hosted on Vercel. The backend is configured for Vercel serverless deployment using `/tmp` runtime storage and SQLite for demo use. For production, connect PostgreSQL and persistent object storage.

## Folder Structure

```text
DeepShield AI
├── backend/                 FastAPI API, auth, DB models, detection services
├── frontend/                React + Vite cyber forensics console
├── ml/                      Training, dataset, and evaluation scripts
├── docs/                    Installation, API, deployment, research, PPT content
├── diagrams/                Mermaid system architecture diagrams
├── nginx/                   Production web server config
├── postman/                 API testing collection
├── sample_data/             Sample prediction/test placeholders
├── storage/                 Uploads and generated PDF reports
└── docker-compose.yml       Full stack local deployment
```

## System Architecture

```mermaid
flowchart LR
  U["User"] --> FE["React + Vite"]
  FE --> API["FastAPI REST API"]
  API --> DB[("PostgreSQL")]
  API --> ML["EfficientNet + CNN-LSTM Ensemble"]
  ML --> XAI["Grad-CAM Heatmaps"]
  ML --> PDF["PDF Reports"]
```

## Clone And Run Locally

Clone the project:

```bash
git clone https://github.com/sudhir-boottttt/DeepShield-AI-boot.git
cd DeepShield-AI-boot
```

Backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API docs:

```text
http://127.0.0.1:8000/docs
```

Frontend:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend URL:

```text
http://127.0.0.1:5173
```

Docker:

```bash
docker compose up --build
```

The first registered user becomes `admin`; later users become `user`.

Default local test account used during development:

```text
Email: admin@deepshield.ai
Password: DeepShield@123
Role: admin
```

## Deploy To Vercel

Deploy backend API:

```bash
cd backend
vercel deploy --prod --yes
```

Deploy frontend and point it at the hosted backend:

```bash
cd frontend
vercel deploy --prod --yes --env VITE_API_URL=https://backend-kohl-psi-52.vercel.app/api/v1
```

The backend deployment exposes:

```text
https://backend-kohl-psi-52.vercel.app/health
https://backend-kohl-psi-52.vercel.app/docs
https://backend-kohl-psi-52.vercel.app/api/v1
```

## Core Features

- JWT login/register and role-based access.
- Secure media upload validation for `jpg`, `png`, `mp4`, `mov`, and `avi`.
- Real/fake prediction with confidence scores and probability charts.
- Frame-by-frame video analysis.
- Grad-CAM-style heatmap generation for image explainability.
- Upload history, analytics, model comparison metrics, and admin panel.
- PDF report generation with prediction, confidence, timestamp, and frame analysis.
- Research scripts for EfficientNet training, LSTM temporal modeling, ROC curves, and confusion matrices.

## AI Model Notes

The API ships with a deterministic detector facade so the full product runs immediately on a laptop. Replace `backend/app/ml/detector.py` with trained weights from:

- `ml/training/train_image_model.py`
- `ml/training/train_video_lstm.py`
- `ml/evaluation/evaluate_models.py`

Install training dependencies separately:

```bash
pip install -r ml/requirements.txt
```

The interface is intentionally stable: `analyze(media_path, media_type, output_dir)` returns prediction, confidence, probabilities, frame analysis, explanation, and heatmap path.

## API Documentation

Run the backend and open:

- Swagger: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
- Postman collection: `postman/DeepShield_AI.postman_collection.json`

## Defense Value

This project is structured to demonstrate full-stack engineering, applied deep learning, explainable AI, security practices, deployment readiness, and research reporting in one cohesive portfolio system.
