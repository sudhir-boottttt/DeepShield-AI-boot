import { useState } from "react";
import { motion } from "framer-motion";
import { FileUp, Flame, ScanSearch } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../lib/api";

export default function Detect() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (!file) return;
    setLoading(true);
    setError("");
    const data = new FormData();
    data.append("file", file);
    try {
      const response = await api.post("/detections", data, { headers: { "Content-Type": "multipart/form-data" } });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Detection failed");
    } finally {
      setLoading(false);
    }
  };

  const probability = result
    ? [
        { name: "Real", value: result.real_probability },
        { name: "Fake", value: result.fake_probability },
      ]
    : [];

  return (
    <section className="two-column">
      <form className="panel upload-panel" onSubmit={submit}>
        <FileUp size={36} />
        <h2>Upload media for forensic scan</h2>
        <p>Supports jpg, png, mp4, mov, and avi. The backend validates type and size before inference.</p>
        <label className="dropzone">
          <input type="file" accept=".jpg,.jpeg,.png,.mp4,.mov,.avi" onChange={(e) => setFile(e.target.files[0])} />
          <span>{file ? file.name : "Drop or select evidence file"}</span>
        </label>
        {error && <div className="error">{error}</div>}
        <button className="primary-button" disabled={loading || !file}>
          <ScanSearch size={18} /> {loading ? "Analyzing..." : "Run DeepShield Scan"}
        </button>
      </form>

      <div className="panel result-panel">
        {!result ? (
          <div className="empty-state">Awaiting a media sample.</div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="eyebrow">Verdict</span>
            <h2 className={result.prediction === "FAKE" ? "danger" : "success"}>{result.prediction}</h2>
            <div className="confidence">{result.confidence}% confidence</div>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={probability}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e3a55" />
                <XAxis dataKey="name" stroke="#8bb2c9" />
                <YAxis stroke="#8bb2c9" />
                <Tooltip contentStyle={{ background: "#081827", border: "1px solid #1d4b6d" }} />
                <Bar dataKey="value" fill="#28e0ff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="explain">
              <Flame size={18} /> {result.explanation}
            </div>
          </motion.div>
        )}
      </div>

      {result?.frame_analysis?.length > 0 && (
        <div className="panel wide">
          <h2>Frame-by-frame analysis</h2>
          <div className="table">
            {result.frame_analysis.map((frame) => (
              <div className="table-row" key={`${frame.frame}-${frame.timestamp}`}>
                <span>Frame {frame.frame}</span>
                <span>{frame.timestamp}s</span>
                <strong>{frame.fake_probability}% fake</strong>
                <span>{frame.suspicious_regions} suspicious regions</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
