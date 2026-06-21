import { useEffect, useState } from "react";
import api from "../api/axios";

const STATUS_STYLE = {
  pending: { bg: "#fdf2d8", color: "#8a6a10" },
  accepted: { bg: "#e3f0e2", color: "var(--color-success)" },
  rejected: { bg: "#fbe4e2", color: "var(--color-danger)" },
};

// Shows the logged-in user's own request history with live status,
// satisfying the "user request status display" requirement.
const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get("/requests/my");
        setRequests(res.data.requests);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  if (loading) return <div className="spinner-wrap">Loading your requests...</div>;

  return (
    <div className="container" style={{ padding: "32px 20px 60px", maxWidth: 800 }}>
      <h2>My requests</h2>

      {requests.length === 0 ? (
        <p style={{ color: "var(--color-ink-soft)" }}>You haven't requested any books yet.</p>
      ) : (
        requests.map((req) => {
          const style = STATUS_STYLE[req.status];
          return (
            <div key={req._id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-line)" }}>
              <img src={req.book.coverImage} alt={req.book.title} style={{ width: 50, height: 66, objectFit: "cover", borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <strong>{req.book.title}</strong>
                <p style={{ margin: "2px 0", fontSize: "0.85rem", color: "var(--color-ink-soft)" }}>
                  Quantity: {req.quantity} &middot; Requested {new Date(req.createdAt).toLocaleDateString()}
                </p>
                {req.message && <p style={{ margin: 0, fontSize: "0.82rem", fontStyle: "italic" }}>"{req.message}"</p>}
              </div>
              <span style={{ background: style.bg, color: style.color, padding: "5px 12px", borderRadius: 20, fontSize: "0.78rem", fontWeight: 700, textTransform: "capitalize" }}>
                {req.status}
              </span>
            </div>
          );
        })
      )}
    </div>
  );
};

export default MyRequests;
