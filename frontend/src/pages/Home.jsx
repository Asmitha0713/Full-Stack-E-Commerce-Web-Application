import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import api from "../api/axios";
import BookCard from "../components/BookCard";
import Pagination from "../components/Pagination";

const CATEGORIES = ["All", "Fiction", "Non-Fiction", "Academic", "Children", "Comics", "Self-Help", "Biography"];

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Re-fetch whenever the filters or page change. The search box has its own
  // debounce-free fetch on submit so we don't spam the API on every keystroke.
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const res = await api.get("/books", {
          params: { keyword, category, page, limit: 8 },
        });
        setBooks(res.data.books);
        setTotalPages(res.data.totalPages);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [keyword, category, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setKeyword(e.target.elements.search.value);
  };

  return (
    <div className="container" style={{ padding: "32px 20px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <span className="stamp" style={{ color: "var(--color-sage)" }}>Est. Online, Read Everywhere</span>
        <h1 style={{ fontSize: "2.1rem", marginTop: 10 }}>The BookHaven Catalogue</h1>
        <p style={{ color: "var(--color-ink-soft)" }}>Browse, wishlist, or request the next book you'll love.</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 24, alignItems: "center", justifyContent: "center" }}>
        <form onSubmit={handleSearchSubmit} style={{ display: "flex", gap: 8 }}>
          <input name="search" placeholder="Search by title or author..." defaultValue={keyword}
            style={{ padding: "9px 12px", borderRadius: 8, border: "1.5px solid var(--color-line)", minWidth: 240 }} />
          <button className="btn btn-primary btn-sm"><FiSearch /> Search</button>
        </form>

        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          style={{ padding: "9px 12px", borderRadius: 8, border: "1.5px solid var(--color-line)" }}
        >
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="spinner-wrap">Loading books...</div>
      ) : books.length === 0 ? (
        <p style={{ textAlign: "center", color: "var(--color-ink-soft)" }}>No books match your search.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 18 }}>
          {books.map((book) => <BookCard key={book._id} book={book} />)}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
};

export default Home;
