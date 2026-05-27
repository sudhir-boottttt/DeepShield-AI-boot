from pathlib import Path
from uuid import uuid4

from fastapi import HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.ml.detector import detector
from app.models.detection import Detection
from app.models.user import User
from app.services.report_service import generate_pdf_report


async def save_upload(file: UploadFile) -> tuple[str, str]:
    settings = get_settings()
    content_type = file.content_type or ""
    if content_type in settings.allowed_image_types:
        media_type = "image"
    elif content_type in settings.allowed_video_types:
        media_type = "video"
    else:
        raise HTTPException(status_code=400, detail="Unsupported file type")

    data = await file.read()
    if len(data) > settings.max_upload_bytes:
        raise HTTPException(status_code=413, detail="File exceeds upload size limit")

    safe_name = f"{uuid4().hex}_{Path(file.filename or 'upload').name}"
    path = Path(settings.upload_dir) / safe_name
    path.write_bytes(data)
    return str(path), media_type


def create_detection(db: Session, user: User, file: UploadFile, path: str, media_type: str) -> Detection:
    detection = Detection(
        user_id=user.id,
        filename=file.filename or Path(path).name,
        media_type=media_type,
        storage_path=path,
        status="processing",
    )
    db.add(detection)
    db.commit()
    db.refresh(detection)
    return detection


def run_detection(db: Session, detection: Detection) -> Detection:
    settings = get_settings()
    result = detector.analyze(detection.storage_path, detection.media_type, str(settings.upload_dir))
    detection.prediction = result.prediction
    detection.confidence = result.confidence
    detection.fake_probability = result.fake_probability
    detection.real_probability = result.real_probability
    detection.explanation = result.explanation
    detection.frame_analysis = result.frame_analysis
    detection.heatmap_path = result.heatmap_path
    detection.status = "completed"
    db.add(detection)
    db.commit()
    db.refresh(detection)
    detection.report_path = generate_pdf_report(detection)
    db.add(detection)
    db.commit()
    db.refresh(detection)
    return detection
