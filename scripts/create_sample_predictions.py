import json
from pathlib import Path

rows = [
    {"y_true": 0, "y_score": 0.12},
    {"y_true": 0, "y_score": 0.31},
    {"y_true": 1, "y_score": 0.77},
    {"y_true": 1, "y_score": 0.92},
    {"y_true": 1, "y_score": 0.61},
    {"y_true": 0, "y_score": 0.44},
]

out = Path("sample_data/predictions.json")
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(rows, indent=2))
print(out)
