import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as api from "../api";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";
import MediaField from "../components/MediaField.jsx";
import { MAX_WORDS, countWords, truncateWords } from "../utils";

const EMPTY = { title: "", author: "", content: "", image: "", video: "" };

export default function BlogForm({ onSave }) {
  const { id } = useParams();
  const editing = Boolean(id);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState("");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [trimmed, setTrimmed] = useState(false);

  useEffect(() => {
    if (!editing) { setForm(EMPTY); return; }
    setLoading(true);
    api
      .getBlog(id)
      .then((b) => setForm({ title: b.title, author: b.author, content: b.content, image: b.image || "", video: b.video || "" }))
      .catch((e) => setLoadError(e.message))
      .finally(() => setLoading(false));
  }, [id, editing]);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const words = countWords(form.content);

  const onContent = (e) => {
    let v = e.target.value;
    if (countWords(v) > MAX_WORDS) {
      v = truncateWords(v, MAX_WORDS);   // hard limit: extra words are cut off
      setTrimmed(true);
    } else setTrimmed(false);
    set("content")(v);
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Add a title for your blog.";
    if (!form.author.trim()) e.author = "Tell readers who wrote this.";
    if (!form.content.trim()) e.content = "Write something before publishing.";
    else if (words > MAX_WORDS) e.content = `Blogs can have at most ${MAX_WORDS} words.`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setSubmitError("");
    if (!validate()) return;
    setSaving(true);
    try {
      await onSave(
        { ...form, title: form.title.trim(), author: form.author.trim() },
        id
      );
    } catch (e) {
      setSubmitError(e.message + " Your changes are still here — try saving again.");
      setSaving(false);
    }
  };

  if (loading) return <Loader label="Loading blog…" />;
  if (loadError)
    return (
      <Message
        tone="error"
        emoji="😵"
        title="Couldn't load this blog"
        text={loadError}
        action={<Link className="btn btn-primary" to="/">Back to all blogs</Link>}
      />
    );

  const pct = Math.min(100, (words / MAX_WORDS) * 100);
  const meterClass = words >= MAX_WORDS ? "full" : words > MAX_WORDS * 0.9 ? "warn" : "";

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Link to={editing ? `/blog/${id}` : "/"} className="back">← Cancel</Link>
      <h1 className="form-title">{editing ? "Edit blog" : "Write a new blog"}</h1>

      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" value={form.title} onChange={(e) => set("title")(e.target.value)} placeholder="Give it a catchy title" maxLength={120} />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="author">Author</label>
        <input id="author" value={form.author} onChange={(e) => set("author")(e.target.value)} placeholder="Your name" maxLength={60} />
        {errors.author && <p className="field-error">{errors.author}</p>}
      </div>

      <div className="field">
        <label htmlFor="content">Content</label>
        <textarea id="content" rows={12} value={form.content} onChange={onContent} placeholder="Start writing your story…" />
        <div className="meter-wrap">
          <div className="meter"><div className={`meter-fill ${meterClass}`} style={{ width: `${pct}%` }} /></div>
          <span className={`word-count ${meterClass}`}>{words} / {MAX_WORDS} words</span>
        </div>
        {trimmed && <p className="field-error">Word limit reached — extra words were removed.</p>}
        {errors.content && <p className="field-error">{errors.content}</p>}
      </div>

      <MediaField kind="image" value={form.image} onChange={set("image")} maxMB={2} />
      <MediaField kind="video" value={form.video} onChange={set("video")} maxMB={5} />

      {submitError && <div className="banner-error" role="alert">{submitError}</div>}

      <div className="row">
        <button className="btn btn-primary btn-big" disabled={saving}>
          {saving ? "Saving…" : editing ? "Save changes" : "Publish blog"}
        </button>
        <Link className="btn btn-ghost btn-big" to={editing ? `/blog/${id}` : "/"}>Cancel</Link>
      </div>
    </form>
  );
}
