import { useRef, useState } from "react";
import { Camera, Radar } from "lucide-react";

export default function Webcam() {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);

  const start = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    videoRef.current.srcObject = stream;
    setActive(true);
  };

  return (
    <section className="two-column">
      <div className="panel webcam-panel">
        <video ref={videoRef} autoPlay playsInline muted />
        {!active && <button className="primary-button" onClick={start}><Camera size={18} /> Start webcam</button>}
      </div>
      <div className="panel">
        <h2>Live stream analysis</h2>
        <div className="scan-ring"><Radar size={72} /></div>
        <p>
          The browser stream can be sampled to `/webcam/analyze-frame` for live face tracking, temporal flicker
          checks, and lip-sync inconsistency scoring.
        </p>
        <div className="status-stack">
          <span>Face tracking: ready</span>
          <span>Temporal model: standby</span>
          <span>Forgery alert threshold: 72%</span>
        </div>
      </div>
    </section>
  );
}
