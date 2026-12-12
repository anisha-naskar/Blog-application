import { Link } from "react-router-dom";
import { ACCENTS, excerpt, formatDate, readTime } from "../utils";

export default function BlogCard({ blog, index, onDelete }) {
  const accent = ACCENTS[index % ACCENTS.length];
  return (
    <article className={`card accent-${accent}`} style={{ "--i": index }}>
      <div className="card-cover">
        {blog.image ? (
          <img src={blog.image} alt="" loading="lazy" />
        ) : (
          <span className="card-initial">{blog.title.charAt(0).toUpperCase()}</span>
        )}
        {blog.video && <span className="badge">🎬 Video</span>}
      </div>
      <div className="card-body">
        <h3 className="card-title">
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </h3>
        <p className="card-meta">
          By {blog.author} • {formatDate(blog.createdAt)} • {readTime(blog.content)} min read
        </p>
        <p className="card-excerpt">{excerpt(blog.content)}</p>
        <div className="card-actions">
          <Link className="btn btn-small btn-primary" to={`/blog/${blog.id}`}>Read</Link>
          <Link className="btn btn-small btn-soft" to={`/edit/${blog.id}`}>Edit</Link>
          <button className="btn btn-small btn-outline-danger" onClick={() => onDelete(blog)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
