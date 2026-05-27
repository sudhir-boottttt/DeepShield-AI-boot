# Deployment Guide

## Docker Compose

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

## Production Checklist

- Replace `SECRET_KEY`.
- Use PostgreSQL with backups.
- Store trained model artifacts in versioned object storage.
- Configure S3 for uploaded media if required.
- Put Nginx or a cloud load balancer in front of the API.
- Enable HTTPS, access logs, and upload scanning.
- Move long inference jobs to Celery workers.
- Add observability: structured logs, metrics, traces, and model drift monitoring.
