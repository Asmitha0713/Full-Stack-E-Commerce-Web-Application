import { Link, useNavigate } from "react-router-dom";
import { FiBookOpen, FiShoppingCart, FiHeart, FiUser, FiLogOut, FiGrid } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header style={{ borderBottom: "1px solid var(--color-line)", background: "var(--color-surface)" }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--color-maroon-dark)" }}>
          <FiBookOpen size={22} />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.25rem" }}>BookHaven</span>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: 18, fontSize: "0.9rem" }}>
          <Link to="/">Catalogue</Link>

          {user && user.role === "user" && (
            <>
              <Link to="/wishlist" style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <FiHeart /> Wishlist
              </Link>
              <Link to="/cart" style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <FiShoppingCart /> Cart
              </Link>
              <Link to="/my-requests">My Requests</Link>
            </>
          )}

          {user && user.role === "admin" && (
            <Link to="/admin" style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <FiGrid /> Admin Dashboard
            </Link>
          )}

          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign up</Link>
            </>
          )}

          {user && (
            <button onClick={handleLogout} className="btn btn-outline btn-sm" style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <FiLogOut /> Logout
            </button>
          )}

          {user && (
            <span style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--color-ink-soft)" }}>
              <FiUser /> {user.name.split(" ")[0]}
            </span>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
