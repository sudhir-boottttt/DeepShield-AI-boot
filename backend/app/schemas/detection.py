from datetime import datetime

from pydantic import BaseModel


class FrameAnalysis(BaseModel):
    frame: int
    timestamp: float
    fake_probability: float
    suspicious_regions: int


class DetectionResponse(BaseModel):
    id: int
    filename: str
    media_type: str
    prediction: str
    confidence: float
    fake_probability: float
    real_probability: float
    status: str
    explanation: str
    frame_analysis: list[FrameAnalysis]
    heatmap_path: str | None
    report_path: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class ModelComparisonResponse(BaseModel):
    model: str
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    auc: float
