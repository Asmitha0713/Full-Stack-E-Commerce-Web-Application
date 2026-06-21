import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import api from "../api/axios";

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await api.get("/wishlist");
        setItems(res.data.items);
      } catch (err) {
        toast.error("Failed to load wishlist.");
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  const removeItem = async (id) => {
    try {
      await api.delete(`/wishlist/${id}`);
      setItems((prev) => prev.filter((it) => it._id !== id));
      toast.success("Removed from wishlist.");
    } catch (err) {
      toast.error("Could not remove item.");
    }
  };

  const moveToCart = async (bookId, wishlistId) => {
    try {
      await api.post("/cart", { bookId, quantity: 1 });
      await api.delete(`/wishlist/${wishlistId}`);
      setItems((prev) => prev.filter((it) => it._id !== wishlistId));
      toast.success("Moved to cart.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not move to cart.");
    }
  };

  if (loading) return <div className="spinner-wrap">Loading wishlist...</div>;

  return (
    <div className="container" style={{ padding: "32px 20px 60px", maxWidth: 760 }}>
      <h2>Your wishlist</h2>

      {items.length === 0 ? (
        <p style={{ color: "var(--color-ink-soft)" }}>
          No books saved yet. <Link to="/">Browse the catalogue</Link>.
        </p>
      ) : (
        items.map((item) => (
          <div key={item._id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-line)" }}>
            <img src={item.book.coverImage} alt={item.book.title} style={{ width: 56, height: 74, objectFit: "cover", borderRadius: 6 }} />
            <div style={{ flex: 1 }}>
              <strong>{item.book.title}</strong>
              <p style={{ margin: "2px 0", color: "var(--color-ink-soft)", fontSize: "0.85rem" }}>Rs. {item.book.price.toFixed(2)}</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => moveToCart(item.book._id, item._id)}>
              <FiShoppingCart /> Move to cart
            </button>
            <button className="btn btn-sm" style={{ background: "transparent", color: "var(--color-danger)" }} onClick={() => removeItem(item._id)}>
              <FiTrash2 />
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Wishlist;
