import { useEffect, useState } from "react";
import { Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../lib/api";

export default function Analytics() {
  const [summary, setSummary] = useState({ series: [] });
  const [models, setModels] = useState([]);

  useEffect(() => {
    api.get("/analytics/summary").then(({ data }) => setSummary(data));
    api.get("/analytics/model-comparison").then(({ data }) => setModels(data));
  }, []);

  return (
    <section className="two-column">
      <div className="panel">
        <h2>Real vs Fake statistics</h2>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={summary.series} dataKey="value" nameKey="name" outerRadius={96}>
              {summary.series.map((_, index) => (
                <Cell key={index} fill={index === 0 ? "#39ffb6" : "#ff4d6d"} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="panel">
        <h2>Model metrics</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={models}>
            <XAxis dataKey="model" stroke="#8bb2c9" />
            <YAxis stroke="#8bb2c9" />
            <Tooltip contentStyle={{ background: "#081827", border: "1px solid #1d4b6d" }} />
            <Legend />
            <Line dataKey="precision" stroke="#28e0ff" strokeWidth={3} />
            <Line dataKey="recall" stroke="#39ffb6" strokeWidth={3} />
            <Line dataKey="f1_score" stroke="#ffcc66" strokeWidth={3} />
            <Line dataKey="auc" stroke="#ff4d6d" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="panel wide">
        <h2>Research metrics table</h2>
        <div className="table">
          {models.map((model) => (
            <div className="table-row" key={model.model}>
              <strong>{model.model}</strong>
              <span>Accuracy {model.accuracy}%</span>
              <span>Precision {model.precision}%</span>
              <span>Recall {model.recall}%</span>
              <span>F1 {model.f1_score}%</span>
              <span>AUC {model.auc}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
