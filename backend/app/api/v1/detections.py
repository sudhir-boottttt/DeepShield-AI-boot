from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.detection import Detection
from app.models.user import User
from app.schemas.detection import DetectionResponse
from app.services.detection_service import create_detection, run_detection, save_upload


router = APIRouter(prefix="/detections", tags=["Deepfake Detection"])


@router.post("", response_model=DetectionResponse)
async def upload_and_detect(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    path, media_type = await save_upload(file)
    detection = create_detection(db, current_user, file, path, media_type)
    return run_detection(db, detection)


@router.get("", response_model=list[DetectionResponse])
def list_detections(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    query = db.query(Detection).order_by(Detection.created_at.desc())
    if current_user.role != "admin":
        query = query.filter(Detection.user_id == current_user.id)
    return query.limit(100).all()


@router.get("/{detection_id}", response_model=DetectionResponse)
def get_detection(
    detection_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    detection = db.query(Detection).filter(Detection.id == detection_id).first()
    if not detection or (current_user.role != "admin" and detection.user_id != current_user.id):
        raise HTTPException(status_code=404, detail="Detection not found")
    return detection
