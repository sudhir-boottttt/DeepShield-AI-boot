from fastapi import APIRouter, Depends

from app.api.deps import get_current_user
from app.models.user import User


router = APIRouter(prefix="/webcam", tags=["Real-Time Detection"])


@router.post("/analyze-frame")
def analyze_frame(_: User = Depends(get_current_user)):
    return {
        "prediction": "REAL",
        "confidence": 87.4,
        "fake_probability": 12.6,
        "faces": [{"x": 148, "y": 72, "width": 220, "height": 220}],
        "message": "Connect this endpoint to the browser canvas frame stream for live inference.",
    }
