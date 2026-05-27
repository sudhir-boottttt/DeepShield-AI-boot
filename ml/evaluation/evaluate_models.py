import argparse
import json
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
from sklearn.metrics import ConfusionMatrixDisplay, classification_report, confusion_matrix, roc_auc_score, roc_curve


def main():
    parser = argparse.ArgumentParser(description="Generate DeepShield model evaluation artifacts")
    parser.add_argument("--predictions", required=True, help="JSON list with y_true and y_score fields")
    parser.add_argument("--out-dir", default="artifacts/evaluation")
    args = parser.parse_args()

    rows = json.loads(Path(args.predictions).read_text())
    y_true = np.array([row["y_true"] for row in rows])
    y_score = np.array([row["y_score"] for row in rows])
    y_pred = (y_score >= 0.5).astype(int)
    out = Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)

    report = classification_report(y_true, y_pred, target_names=["real", "fake"], output_dict=True)
    report["roc_auc"] = roc_auc_score(y_true, y_score)
    (out / "metrics.json").write_text(json.dumps(report, indent=2))

    ConfusionMatrixDisplay(confusion_matrix(y_true, y_pred), display_labels=["real", "fake"]).plot(cmap="Blues")
    plt.title("DeepShield AI Confusion Matrix")
    plt.savefig(out / "confusion_matrix.png", dpi=180, bbox_inches="tight")
    plt.close()

    fpr, tpr, _ = roc_curve(y_true, y_score)
    plt.plot(fpr, tpr, label=f"AUC={report['roc_auc']:.3f}")
    plt.plot([0, 1], [0, 1], linestyle="--")
    plt.xlabel("False Positive Rate")
    plt.ylabel("True Positive Rate")
    plt.title("ROC Curve")
    plt.legend()
    plt.savefig(out / "roc_curve.png", dpi=180, bbox_inches="tight")


if __name__ == "__main__":
    main()
