import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as api from "../api";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";
import Media from "../components/Media.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import { countWords, formatDate, readTime } from "../utils";

export default function BlogDetail({ onDelete }) {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = () => {
    setLoading(true);
    setError("");
    api.getBlog(id).then(setBlog).catch((e) => setError(e.message)).finally(() => setLoading(false));
  };
  useEffect(load, [id]);

  if (loading) return <Loader label="Opening blog…" />;
  if (error)
    return (
      <Message
        tone="error"
        emoji="😵"
        title="Couldn't open this blog"
        text={error}
        action={
          <div className="row">
            <button className="btn btn-primary" onClick={load}>Try again</button>
            <Link className="btn btn-soft" to="/">All blogs</Link>
          </div>
        }
      />
    );

  return (
    <article className="post">
      <Link to="/" className="back">← All blogs</Link>
      <h1 className="post-title">{blog.title}</h1>
      <p className="card-meta">
        By <strong>{blog.author}</strong> • {formatDate(blog.createdAt)} • {readTime(blog.content)} min read •{" "}
        {countWords(blog.content)} words
        {blog.updatedAt !== blog.createdAt && " • edited"}
      </p>
      <div className="row">
        <Link className="btn btn-primary" to={`/edit/${blog.id}`}>Edit</Link>
        <button className="btn btn-outline-danger" onClick={() => setConfirm(true)}>Delete</button>
      </div>
      <Media image={blog.image} video={blog.video} />
      <div className="post-content">{blog.content}</div>

      {confirm && (
        <ConfirmModal
          title={blog.title}
          busy={busy}
          onCancel={() => setConfirm(false)}
          onConfirm={async () => { setBusy(true); await onDelete(blog.id); }}
        />
      )}
    </article>
  );
}
