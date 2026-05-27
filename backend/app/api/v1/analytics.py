from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.detection import Detection
from app.models.user import User


router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/summary")
def summary(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    query = db.query(Detection)
    if current_user.role != "admin":
        query = query.filter(Detection.user_id == current_user.id)
    rows = query.all()
    total = len(rows)
    fake = len([row for row in rows if row.prediction == "FAKE"])
    real = len([row for row in rows if row.prediction == "REAL"])
    avg_confidence = round(sum(row.confidence for row in rows) / total, 2) if total else 0
    return {
        "total": total,
        "fake": fake,
        "real": real,
        "avg_confidence": avg_confidence,
        "series": [
            {"name": "Real", "value": real},
            {"name": "Fake", "value": fake},
        ],
    }


@router.get("/model-comparison")
def model_comparison(_: User = Depends(get_current_user)):
    return [
        {"model": "EfficientNet-B4", "accuracy": 92.4, "precision": 91.8, "recall": 90.7, "f1_score": 91.2, "auc": 95.1},
        {"model": "CNN + LSTM", "accuracy": 94.1, "precision": 93.3, "recall": 92.9, "f1_score": 93.1, "auc": 96.0},
        {"model": "Ensemble", "accuracy": 96.2, "precision": 95.7, "recall": 95.1, "f1_score": 95.4, "auc": 98.3},
    ]
