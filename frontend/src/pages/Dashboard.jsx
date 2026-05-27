import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Database, Gauge } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import MetricCard from "../components/MetricCard";
import api from "../lib/api";

export default function Dashboard() {
  const [summary, setSummary] = useState({ total: 0, fake: 0, real: 0, avg_confidence: 0 });
  const [detections, setDetections] = useState([]);

  useEffect(() => {
    api.get("/analytics/summary").then(({ data }) => setSummary(data));
    api.get("/detections").then(({ data }) => setDetections(data));
  }, []);

  const trend = detections.slice(0, 12).reverse().map((item, index) => ({
    name: `Run ${index + 1}`,
    fake: item.fake_probability,
    real: item.real_probability,
  }));

  return (
    <section className="page-grid">
      <div className="metrics">
        <MetricCard title="Total scans" value={summary.total} subtitle="media analyzed" icon={Database} />
        <MetricCard title="Fake flagged" value={summary.fake} subtitle="high-risk media" icon={AlertTriangle} />
        <MetricCard title="Real verified" value={summary.real} subtitle="trusted samples" icon={CheckCircle2} />
        <MetricCard title="Avg confidence" value={`${summary.avg_confidence}%`} subtitle="ensemble certainty" icon={Gauge} />
      </div>
      <div className="panel wide">
        <h2>Detection probability trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={trend}>
            <defs>
              <linearGradient id="fake" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#ff4d6d" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#ff4d6d" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="real" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#39ffb6" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#39ffb6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a55" />
            <XAxis dataKey="name" stroke="#8bb2c9" />
            <YAxis stroke="#8bb2c9" />
            <Tooltip contentStyle={{ background: "#081827", border: "1px solid #1d4b6d" }} />
            <Area type="monotone" dataKey="fake" stroke="#ff4d6d" fill="url(#fake)" />
            <Area type="monotone" dataKey="real" stroke="#39ffb6" fill="url(#real)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="panel wide">
        <h2>Recent processing logs</h2>
        <div className="table">
          {detections.map((item) => (
            <div className="table-row" key={item.id}>
              <span>{item.filename}</span>
              <strong className={item.prediction === "FAKE" ? "danger" : "success"}>{item.prediction}</strong>
              <span>{item.confidence}%</span>
              <span>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
