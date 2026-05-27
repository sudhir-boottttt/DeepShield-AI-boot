# API Documentation

Base URL: `http://localhost:8000/api/v1`

## Authentication

`POST /auth/register`

```json
{"name":"Admin","email":"admin@deepshield.ai","password":"DeepShield@123"}
```

`POST /auth/login`

```json
{"email":"admin@deepshield.ai","password":"DeepShield@123"}
```

Use the returned token as:

```text
Authorization: Bearer <token>
```

## Detection

`POST /detections`

Multipart form field:

```text
file=<jpg/png/mp4/mov/avi>
```

Response includes prediction, confidence, real/fake probabilities, explanation, frame analysis, heatmap path, and report path.

## Analytics

- `GET /analytics/summary`
- `GET /analytics/model-comparison`

## Admin

- `GET /admin/users`
- `GET /admin/reports`
- `GET /admin/datasets`
- `POST /admin/retrain`

Admin endpoints require an admin JWT.
