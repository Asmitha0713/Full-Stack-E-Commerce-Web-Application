import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiCheck, FiX } from "react-icons/fi";
import api from "../../api/axios";
import Pagination from "../../components/Pagination";

const STATUS_FILTERS = ["All", "pending", "accepted", "rejected"];

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState("pending");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await api.get("/requests", { params: { status, page, limit: 10 } });
      setRequests(res.data.requests);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      toast.error("Failed to load requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, [status, page]);

  const respond = async (id, newStatus) => {
    try {
      await api.put(`/requests/${id}/status`, { status: newStatus });
      toast.success(`Request ${newStatus}.`);
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update request.");
    }
  };

  return (
    <div className="container" style={{ padding: "32px 20px 60px" }}>
      <h2>Manage requests</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            onClick={() => { setStatus(s); setPage(1); }}
            className={`btn btn-sm ${status === s ? "btn-primary" : "btn-outline"}`}
            style={{ textTransform: "capitalize" }}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner-wrap">Loading...</div>
      ) : requests.length === 0 ? (
        <p style={{ color: "var(--color-ink-soft)" }}>No requests found for this filter.</p>
      ) : (
        requests.map((req) => (
          <div key={req._id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-line)" }}>
            <img src={req.book.coverImage} alt={req.book.title} style={{ width: 48, height: 64, objectFit: "cover", borderRadius: 6 }} />
            <div style={{ flex: 1 }}>
              <strong>{req.book.title}</strong>
              <p style={{ margin: "2px 0", fontSize: "0.85rem", color: "var(--color-ink-soft)" }}>
                Requested by {req.user.name} ({req.user.email}) &middot; Qty: {req.quantity}
              </p>
              {req.message && <p style={{ margin: 0, fontSize: "0.82rem", fontStyle: "italic" }}>"{req.message}"</p>}
            </div>

            {req.status === "pending" ? (
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-sm" style={{ background: "var(--color-success)", color: "#fff" }} onClick={() => respond(req._id, "accepted")}>
                  <FiCheck /> Accept
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => respond(req._id, "rejected")}>
                  <FiX /> Reject
                </button>
              </div>
            ) : (
              <span style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "capitalize", color: req.status === "accepted" ? "var(--color-success)" : "var(--color-danger)" }}>
                {req.status}
              </span>
            )}
          </div>
        ))
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
};

export default AdminRequests;
