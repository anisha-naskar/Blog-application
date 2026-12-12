import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";

export default function Home({ blogs, loading, error, onRetry, onDelete }) {
  const [query, setQuery] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return blogs;
    return blogs.filter((b) =>
      [b.title, b.author, b.content].some((f) => f.toLowerCase().includes(q))
    );
  }, [blogs, query]);

  const confirmDelete = async () => {
    setBusy(true);
    await onDelete(toDelete.id);
    setBusy(false);
    setToDelete(null);
  };

  return (
    <>
      <section className="hero">
        <h1>
          Stories, ideas &amp; <span className="rainbow">everything colourful</span>
        </h1>
        <p>Read what others are writing, or add a blog of your own.</p>
        <div className="search">
          <span className="search-icon">🔍</span>
          <input
            type="search"
            placeholder="Search by title, author or keyword…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search blogs"
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">✕</button>
          )}
        </div>
      </section>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message
          tone="error"
          emoji="😵"
          title="Couldn't load blogs"
          text={error}
          action={<button className="btn btn-primary" onClick={onRetry}>Try again</button>}
        />
      ) : blogs.length === 0 ? (
        <Message
          emoji="📭"
          title="No blogs yet"
          text="Nothing has been published so far. Be the first to write one."
          action={<Link className="btn btn-primary" to="/new">Write a blog</Link>}
        />
      ) : results.length === 0 ? (
        <Message
          emoji="🕵️"
          title={`No blogs match “${query}”`}
          text="Try a different keyword, or clear the search to see everything."
          action={<button className="btn btn-soft" onClick={() => setQuery("")}>Clear search</button>}
        />
      ) : (
        <>
          <p className="count">
            {query ? `${results.length} of ${blogs.length} blogs` : `${blogs.length} blog${blogs.length > 1 ? "s" : ""}`}
          </p>
          <div className="grid">
            {results.map((b, i) => (
              <BlogCard key={b.id} blog={b} index={i} onDelete={setToDelete} />
            ))}
          </div>
        </>
      )}

      {toDelete && (
        <ConfirmModal
          title={toDelete.title}
          busy={busy}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}
