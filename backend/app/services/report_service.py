from datetime import datetime
from pathlib import Path

from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

from app.core.config import get_settings
from app.models.detection import Detection


def generate_pdf_report(detection: Detection) -> str:
    settings = get_settings()
    path = Path(settings.report_dir) / f"detection_{detection.id}.pdf"
    c = canvas.Canvas(str(path), pagesize=letter)
    width, height = letter

    c.setFont("Helvetica-Bold", 20)
    c.drawString(50, height - 60, "DeepShield AI Detection Report")
    c.setFont("Helvetica", 11)
    c.drawString(50, height - 95, f"Report generated: {datetime.utcnow().isoformat()} UTC")
    c.drawString(50, height - 120, f"File: {detection.filename}")
    c.drawString(50, height - 145, f"Prediction: {detection.prediction}")
    c.drawString(50, height - 170, f"Confidence: {detection.confidence:.2f}%")
    c.drawString(50, height - 195, f"Fake probability: {detection.fake_probability:.2f}%")
    c.drawString(50, height - 220, f"Real probability: {detection.real_probability:.2f}%")
    c.drawString(50, height - 255, "Explainability:")
    c.setFont("Helvetica", 10)
    text = c.beginText(50, height - 275)
    for line in detection.explanation[:900].splitlines() or [detection.explanation[:900]]:
        text.textLine(line)
    c.drawText(text)

    y = height - 380
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "Frame-level Analysis")
    y -= 22
    c.setFont("Helvetica", 9)
    for frame in detection.frame_analysis[:18]:
        c.drawString(
            50,
            y,
            f"Frame {frame['frame']} | {frame['timestamp']:.2f}s | fake={frame['fake_probability']:.2f}% | suspicious regions={frame['suspicious_regions']}",
        )
        y -= 16

    c.showPage()
    c.save()
    return str(path)
