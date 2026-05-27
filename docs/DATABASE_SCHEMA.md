# Database Schema

## users

| Column | Type | Notes |
|---|---|---|
| id | integer | Primary key |
| name | string | Display name |
| email | string | Unique login identity |
| password_hash | string | Bcrypt hash |
| role | enum | `admin` or `user` |
| created_at | timestamp | Registration timestamp |

## detections

| Column | Type | Notes |
|---|---|---|
| id | integer | Primary key |
| user_id | integer | FK to users |
| filename | string | Original filename |
| media_type | string | image or video |
| storage_path | text | Local/S3 path |
| prediction | string | REAL, FAKE, PROCESSING |
| confidence | float | Final confidence |
| fake_probability | float | Fake probability |
| real_probability | float | Real probability |
| status | string | queued, processing, completed, failed |
| explanation | text | XAI explanation |
| frame_analysis | json | Per-frame scores |
| heatmap_path | text | Grad-CAM artifact |
| report_path | text | PDF artifact |
| created_at | timestamp | Scan timestamp |
