import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, FileSearch, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <main className="landing">
      <section className="hero">
        <div className="hero-overlay" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <span className="eyebrow">M.Tech AI security research project</span>
          <h1>DeepShield AI</h1>
          <p>
            A production-style deepfake forensics platform for image, video, webcam, explainable AI, and model
            evaluation workflows.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/register">
              Launch Console <ArrowRight size={18} />
            </Link>
            <Link className="secondary-button" to="/login">Sign in</Link>
          </div>
        </motion.div>
      </section>
      <section className="feature-strip">
        {[
          { icon: ShieldCheck, title: "Cyber Forensics", text: "Real/fake confidence, heatmaps, and PDF reporting." },
          { icon: BrainCircuit, title: "Ensemble AI", text: "EfficientNet, CNN-LSTM, transfer learning, and model comparison." },
          { icon: FileSearch, title: "Research Ready", text: "Metrics, ROC, confusion matrix, dataset scripts, and defense docs." },
        ].map(({ icon: Icon, title, text }) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
