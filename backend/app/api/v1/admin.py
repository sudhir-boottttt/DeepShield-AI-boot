from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_admin
from app.db.session import get_db
from app.models.detection import Detection
from app.models.user import User


router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/users")
def users(db: Session = Depends(get_db), _: User = Depends(require_admin)):
    return [
        {"id": user.id, "name": user.name, "email": user.email, "role": user.role, "created_at": user.created_at}
        for user in db.query(User).order_by(User.created_at.desc()).all()
    ]


@router.get("/reports")
def reports(db: Session = Depends(get_db), _: User = Depends(require_admin)):
    return db.query(Detection).order_by(Detection.created_at.desc()).limit(200).all()


@router.get("/datasets")
def datasets(_: User = Depends(require_admin)):
    return {
        "supported": ["FaceForensics++", "Celeb-DF", "DFDC", "DeepFake Detection Challenge"],
        "status": "Configure dataset credentials and run ml/datasets/download_datasets.py",
    }


@router.post("/retrain")
def retrain(_: User = Depends(require_admin)):
    return {"status": "queued", "message": "Model retraining job accepted by DeepShield training pipeline"}
