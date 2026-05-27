# Installation Guide

## Prerequisites

- Python 3.11+
- Node.js 20+
- PostgreSQL 15+ for production
- Docker Desktop for containerized deployment

## Local Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

For quick development, the default config can use SQLite. For production, set `DATABASE_URL` to PostgreSQL.

## Local Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Admin Account

Register the first account from the UI. The backend automatically assigns it the `admin` role.
