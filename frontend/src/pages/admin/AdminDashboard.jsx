import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiUsers, FiBook, FiInbox, FiCheckCircle, FiXCircle, FiSlash } from "react-icons/fi";
import api from "../../api/axios";

// Small reusable stat tile — keeps the dashboard grid declarative and consistent.
const StatTile = ({ icon, label, value, color }) => (
  <div style={{ background: "#fff", border: "1px solid var(--color-line)", borderRadius: 12, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 42, height: 42, borderRadius: "50%", background: color + "22", color, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {icon}
    </div>
    <div>
      <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--color-ink-soft)" }}>{label}</p>
      <strong style={{ fontSize: "1.4rem" }}>{value}</strong>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await api.get("/admin/stats");
      setStats(res.data.stats);
    };
    fetchStats();
  }, []);

  if (!stats) return <div className="spinner-wrap">Loading dashboard...</div>;

  return (
    <div className="container" style={{ padding: "32px 20px 60px" }}>
      <h2>Admin dashboard</h2>
      <p style={{ color: "var(--color-ink-soft)", marginTop: -8 }}>Live overview of the store.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14, marginTop: 22 }}>
        <StatTile icon={<FiUsers />} label="Total customers" value={stats.totalUsers} color="var(--color-maroon)" />
        <StatTile icon={<FiBook />} label="Total books" value={stats.totalBooks} color="var(--color-sage)" />
        <StatTile icon={<FiInbox />} label="Total requests" value={stats.totalRequests} color="var(--color-gold)" />
        <StatTile icon={<FiCheckCircle />} label="Accepted" value={stats.accepted} color="var(--color-success)" />
        <StatTile icon={<FiXCircle />} label="Rejected" value={stats.rejected} color="var(--color-danger)" />
        <StatTile icon={<FiSlash />} label="Banned users" value={stats.bannedUsers} color="#7a4a18" />
      </div>

      <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
        <Link to="/admin/books" className="btn btn-primary">Manage books</Link>
        <Link to="/admin/requests" className="btn btn-outline">Manage requests ({stats.pending} pending)</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
