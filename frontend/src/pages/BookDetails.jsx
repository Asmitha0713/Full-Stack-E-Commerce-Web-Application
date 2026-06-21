import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiShoppingCart, FiHeart, FiSend } from "react-icons/fi";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const BookDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestQty, setRequestQty] = useState(1);
  const [requestMsg, setRequestMsg] = useState("");
  const [showRequestForm, setShowRequestForm] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data.book);
      } catch (err) {
        toast.error("Book not found.");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id, navigate]);

  const requireLogin = () => {
    if (!user) {
      toast.info("Please log in first.");
      navigate("/login");
      return false;
    }
    return true;
  };

  const handleAddToCart = async () => {
    if (!requireLogin()) return;
    try {
      await api.post("/cart", { bookId: book._id, quantity: 1 });
      toast.success("Added to cart.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add to cart.");
    }
  };

  const handleAddToWishlist = async () => {
    if (!requireLogin()) return;
    try {
      await api.post("/wishlist", { bookId: book._id });
      toast.success("Added to wishlist.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add to wishlist.");
    }
  };

  const handleSendRequest = async (e) => {
    e.preventDefault();
    if (!requireLogin()) return;
    if (requestQty < 1) {
      toast.error("Quantity must be at least 1.");
      return;
    }
    try {
      await api.post("/requests", { bookId: book._id, quantity: requestQty, message: requestMsg });
      toast.success("Request sent to the admin.");
      setShowRequestForm(false);
      setRequestMsg("");
      setRequestQty(1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send request.");
    }
  };

  if (loading) return <div className="spinner-wrap">Loading...</div>;
  if (!book) return null;

  return (
    <div className="container" style={{ padding: "32px 20px 60px" }}>
      <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
        <img
          src={book.coverImage}
          alt={book.title}
          style={{ width: 260, aspectRatio: "3/4", objectFit: "cover", borderRadius: 12, boxShadow: "var(--shadow-card)" }}
        />

        <div style={{ flex: "1 1 320px" }}>
          <span className="stamp" style={{ color: "var(--color-sage)" }}>{book.category}</span>
          <h1 style={{ marginTop: 10 }}>{book.title}</h1>
          <p style={{ color: "var(--color-ink-soft)", marginTop: -6 }}>by {book.author}</p>
          <p style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--color-maroon)" }}>Rs. {book.price.toFixed(2)}</p>
          <p style={{ fontSize: "0.85rem", color: book.stock > 0 ? "var(--color-success)" : "var(--color-danger)" }}>
            {book.stock > 0 ? `${book.stock} in stock` : "Currently out of stock"}
          </p>
          <p style={{ marginTop: 14, lineHeight: 1.7 }}>{book.description}</p>

          <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={handleAddToCart} disabled={book.stock <= 0}>
              <FiShoppingCart /> Add to cart
            </button>
            <button className="btn btn-outline" onClick={handleAddToWishlist}>
              <FiHeart /> Add to wishlist
            </button>
            <button className="btn btn-gold" onClick={() => requireLogin() && setShowRequestForm(!showRequestForm)}>
              <FiSend /> Request this book
            </button>
          </div>

          {showRequestForm && (
            <form onSubmit={handleSendRequest} style={{ marginTop: 20, background: "#fff", border: "1px solid var(--color-line)", borderRadius: 10, padding: 16 }}>
              <div className="field">
                <label>Quantity</label>
                <input type="number" min="1" value={requestQty} onChange={(e) => setRequestQty(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Message to admin (optional)</label>
                <textarea rows="3" value={requestMsg} onChange={(e) => setRequestMsg(e.target.value)} placeholder="E.g. need 3 copies for a book club" />
              </div>
              <button className="btn btn-primary btn-sm">Submit request</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
