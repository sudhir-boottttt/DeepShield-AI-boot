export default function Research() {
  return (
    <section className="page-grid">
      <div className="panel wide">
        <h2>Research methodology</h2>
        <p>
          DeepShield AI is organized around a transfer-learning pipeline: face extraction, EfficientNet feature
          encoding, temporal LSTM aggregation, Grad-CAM explainability, and ensemble calibration. The architecture
          supports FaceForensics++, Celeb-DF, DFDC, and Kaggle DeepFake Detection Challenge datasets.
        </p>
      </div>
      {[
        ["CNN + EfficientNet", "Frame-level texture, blending, illumination, and compression artifact detection."],
        ["CNN + LSTM", "Temporal inconsistency analysis across sampled video frames."],
        ["Grad-CAM", "Heatmap evidence for suspicious facial regions and explainable AI reporting."],
        ["Evaluation", "Precision, recall, F1-score, ROC curve, AUC, and confusion matrix outputs."],
        ["Bonus modules", "Audio deepfake hooks, lip-sync analysis, authenticity hashing, and PWA support."],
      ].map(([title, text]) => (
        <article className="panel research-card" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </section>
  );
}
