import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Like ProtectedRoute, but also checks role === "admin".
// A logged-in normal user trying to visit an admin page gets bounced home.
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner-wrap">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/" replace />;
  return children;
};

export default AdminRoute;
