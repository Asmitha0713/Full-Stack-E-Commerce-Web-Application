import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiTrash2, FiSend } from "react-icons/fi";
import api from "../api/axios";

const Cart = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");
      setItems(res.data.items);
    } catch (err) {
      toast.error("Failed to load cart.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const updateQty = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      await api.put(`/cart/${id}`, { quantity });
      setItems((prev) => prev.map((it) => (it._id === id ? { ...it, quantity } : it)));
    } catch (err) {
      toast.error("Could not update quantity.");
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/cart/${id}`);
      setItems((prev) => prev.filter((it) => it._id !== id));
      toast.success("Removed from cart.");
    } catch (err) {
      toast.error("Could not remove item.");
    }
  };

  // "Empty cart validation before request" — covered here: a request based on
  // the cart can't be made if there's nothing in it.
  const requestAllFromCart = async () => {
    if (items.length === 0) {
      toast.error("Your cart is empty. Add a book before requesting.");
      return;
    }
    try {
      await Promise.all(
        items.map((it) => api.post("/requests", { bookId: it.book._id, quantity: it.quantity }))
      );
      toast.success("Requests sent for all items in your cart.");
      navigate("/my-requests");
    } catch (err) {
      toast.error("Some requests could not be sent.");
    }
  };

  const total = items.reduce((sum, it) => sum + it.book.price * it.quantity, 0);

  if (loading) return <div className="spinner-wrap">Loading cart...</div>;

  return (
    <div className="container" style={{ padding: "32px 20px 60px", maxWidth: 760 }}>
      <h2>Your cart</h2>

      {items.length === 0 ? (
        <p style={{ color: "var(--color-ink-soft)" }}>
          Your cart is empty. <Link to="/">Browse the catalogue</Link>.
        </p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item._id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-line)" }}>
              <img src={item.book.coverImage} alt={item.book.title} style={{ width: 56, height: 74, objectFit: "cover", borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <strong>{item.book.title}</strong>
                <p style={{ margin: "2px 0", color: "var(--color-ink-soft)", fontSize: "0.85rem" }}>Rs. {item.book.price.toFixed(2)} each</p>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQty(item._id, Number(e.target.value))}
                  style={{ width: 60, padding: "4px 8px", border: "1.5px solid var(--color-line)", borderRadius: 6 }}
                />
              </div>
              <strong>Rs. {(item.book.price * item.quantity).toFixed(2)}</strong>
              <button className="btn btn-sm" style={{ background: "transparent", color: "var(--color-danger)" }} onClick={() => removeItem(item._id)}>
                <FiTrash2 />
              </button>
            </div>
          ))}

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, fontSize: "1.1rem" }}>
            <strong>Total</strong>
            <strong style={{ color: "var(--color-maroon)" }}>Rs. {total.toFixed(2)}</strong>
          </div>

          <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={requestAllFromCart}>
            <FiSend /> Request these books from admin
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
