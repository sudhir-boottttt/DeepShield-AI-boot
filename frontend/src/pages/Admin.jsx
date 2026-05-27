import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import api from "../lib/api";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [datasets, setDatasets] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/admin/users").then(({ data }) => setUsers(data));
    api.get("/admin/datasets").then(({ data }) => setDatasets(data));
  }, []);

  const retrain = async () => {
    const { data } = await api.post("/admin/retrain");
    setMessage(data.message);
  };

  return (
    <section className="two-column">
      <div className="panel">
        <h2>User management</h2>
        <div className="table">
          {users.map((user) => (
            <div className="table-row" key={user.id}>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <span>{user.role}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="panel">
        <h2>Dataset monitoring</h2>
        <p>{datasets?.status}</p>
        <div className="status-stack">
          {datasets?.supported?.map((name) => <span key={name}>{name}</span>)}
        </div>
        <button className="primary-button" onClick={retrain}><RefreshCw size={18} /> Trigger retraining</button>
        {message && <div className="success-box">{message}</div>}
      </div>
    </section>
  );
}
