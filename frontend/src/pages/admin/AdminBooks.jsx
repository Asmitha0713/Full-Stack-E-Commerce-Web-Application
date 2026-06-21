import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import api from "../../api/axios";
import Pagination from "../../components/Pagination";

const emptyForm = { title: "", author: "", category: "Fiction", price: "", stock: "", description: "", coverImage: "" };
const CATEGORIES = ["Fiction", "Non-Fiction", "Academic", "Children", "Comics", "Self-Help", "Biography"];

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchBooks = async () => {
    const res = await api.get("/books", { params: { page, limit: 8 } });
    setBooks(res.data.books);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => { fetchBooks(); }, [page]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Frontend validation for the admin's add/edit book form.
  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.author.trim()) e.author = "Author is required.";
    if (!form.price || Number(form.price) < 0) e.price = "Enter a valid price.";
    if (form.stock === "" || Number(form.stock) < 0) e.stock = "Enter a valid stock quantity.";
    if (!form.description.trim()) e.description = "Description is required.";
    if (!form.coverImage.trim()) e.coverImage = "Cover image URL is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };

    try {
      if (editingId) {
        await api.put(`/books/${editingId}`, payload);
        toast.success("Book updated.");
      } else {
        await api.post("/books", payload);
        toast.success("Book added.");
      }
      resetForm();
      fetchBooks();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save book.");
    }
  };

  const handleEdit = (book) => {
    setForm({
      title: book.title, author: book.author, category: book.category,
      price: book.price, stock: book.stock, description: book.description, coverImage: book.coverImage,
    });
    setEditingId(book._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      await api.delete(`/books/${id}`);
      toast.success("Book deleted.");
      fetchBooks();
    } catch (err) {
      toast.error("Could not delete book.");
    }
  };

  return (
    <div className="container" style={{ padding: "32px 20px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Manage books</h2>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          <FiPlus /> {showForm ? "Close form" : "Add book"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "#fff", border: "1px solid var(--color-line)", borderRadius: 12, padding: 20, marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
          <div className="field">
            <label>Title</label>
            <input name="title" value={form.title} onChange={handleChange} />
            {errors.title && <div className="field-error">{errors.title}</div>}
          </div>
          <div className="field">
            <label>Author</label>
            <input name="author" value={form.author} onChange={handleChange} />
            {errors.author && <div className="field-error">{errors.author}</div>}
          </div>
          <div className="field">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Price (Rs.)</label>
            <input name="price" type="number" min="0" value={form.price} onChange={handleChange} />
            {errors.price && <div className="field-error">{errors.price}</div>}
          </div>
          <div className="field">
            <label>Stock</label>
            <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} />
            {errors.stock && <div className="field-error">{errors.stock}</div>}
          </div>
          <div className="field">
            <label>Cover image URL</label>
            <input name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://..." />
            {errors.coverImage && <div className="field-error">{errors.coverImage}</div>}
          </div>
          <div className="field" style={{ gridColumn: "1 / -1" }}>
            <label>Description</label>
            <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
            {errors.description && <div className="field-error">{errors.description}</div>}
          </div>
          <button className="btn btn-primary" style={{ gridColumn: "1 / -1" }}>
            {editingId ? "Update book" : "Add book"}
          </button>
        </form>
      )}

      <table style={{ width: "100%", marginTop: 24, borderCollapse: "collapse", background: "#fff" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "2px solid var(--color-line)" }}>
            <th style={{ padding: 10 }}>Cover</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id} style={{ borderBottom: "1px solid var(--color-line)" }}>
              <td style={{ padding: 10 }}><img src={b.coverImage} alt={b.title} style={{ width: 36, height: 48, objectFit: "cover", borderRadius: 4 }} /></td>
              <td>{b.title}</td>
              <td>{b.category}</td>
              <td>Rs. {b.price.toFixed(2)}</td>
              <td style={{ color: b.stock === 0 ? "var(--color-danger)" : "inherit" }}>{b.stock}</td>
              <td>
                <button className="btn btn-sm btn-outline" onClick={() => handleEdit(b)} style={{ marginRight: 6 }}><FiEdit2 /></button>
                <button className="btn btn-sm" style={{ background: "transparent", color: "var(--color-danger)" }} onClick={() => handleDelete(b._id)}><FiTrash2 /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
};

export default AdminBooks;
