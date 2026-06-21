import { Link } from "react-router-dom";

// One book tile in the catalogue grid. The torn-edge "shelf tag" strip
// across the bottom-left of the cover is this project's signature visual detail.
const BookCard = ({ book }) => {
  const outOfStock = book.stock <= 0;

  return (
    <Link
      to={`/books/${book._id}`}
      style={{
        display: "block",
        background: "var(--color-surface)",
        border: "1px solid var(--color-line)",
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "var(--shadow-card)",
        color: "inherit",
      }}
    >
      <div style={{ position: "relative", aspectRatio: "3/4", background: "#eee" }}>
        <img src={book.coverImage} alt={book.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <span
          className="stamp"
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "rgba(255,255,255,0.92)",
            color: "var(--color-maroon-dark)",
          }}
        >
          {book.category}
        </span>
        {outOfStock && (
          <span
            style={{
              position: "absolute",
              bottom: 10,
              left: 10,
              background: "var(--color-danger)",
              color: "#fff",
              fontSize: "0.7rem",
              padding: "3px 9px",
              borderRadius: 6,
              fontWeight: 600,
            }}
          >
            Out of stock
          </span>
        )}
      </div>
      <div style={{ padding: "12px 14px" }}>
        <h4 style={{ fontSize: "1rem", margin: "0 0 2px 0" }}>{book.title}</h4>
        <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--color-ink-soft)" }}>{book.author}</p>
        <p style={{ margin: "8px 0 0 0", fontWeight: 700, color: "var(--color-maroon)" }}>Rs. {book.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};

export default BookCard;
