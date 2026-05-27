import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Activity, BarChart3, Brain, Camera, LayoutDashboard, LogOut, Shield, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/detect", label: "Detect", icon: Brain },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/webcam", label: "Webcam", icon: Camera },
  { to: "/research", label: "Research", icon: Activity },
  { to: "/admin", label: "Admin", icon: Users, admin: true },
];

export default function Layout() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Shield size={28} />
          <div>
            <strong>DeepShield</strong>
            <span>AI Forensics</span>
          </div>
        </div>
        <nav>
          {links
            .filter((link) => !link.admin || profile?.role === "admin")
            .map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
        </nav>
        <button
          className="ghost-button"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          <LogOut size={17} /> Logout
        </button>
      </aside>
      <main className="content">
        <header className="topbar">
          <div>
            <span className="eyebrow">Cybersecurity research suite</span>
            <h1>Deepfake Intelligence Console</h1>
          </div>
          <div className="user-pill">{profile?.name || "Researcher"} · {profile?.role || "user"}</div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
