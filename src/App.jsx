import { useCallback, useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import * as api from "./api";
import Home from "./pages/Home.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import BlogForm from "./pages/BlogForm.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import Toasts from "./components/Toasts.jsx";
import Message from "./components/Message.jsx";

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ||
      (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toasts, setToasts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setBlogs(await api.getBlogs());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadBlogs(); }, [loadBlogs]);

  const handleSave = async (data, id) => {
    const saved = id ? await api.updateBlog(id, data) : await api.createBlog(data);
    toast(id ? "Blog updated" : "Blog published");
    await loadBlogs();
    navigate(`/blog/${saved.id}`);
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteBlog(id);
      setBlogs((b) => b.filter((x) => String(x.id) !== String(id)));
      toast("Blog deleted");
      navigate("/");
    } catch (e) {
      toast(e.message, "error");
    }
  };

  return (
    <>
      <div className="blobs" aria-hidden="true">
        <span /><span /><span />
      </div>

      <header className="topbar">
        <Link to="/" className="logo">
          <span className="logo-mark">Z</span>
          <span className="logo-text">Zest Journal</span>
        </Link>
        <nav className="nav">
          <Link to="/new" className="btn btn-primary">+ New blog</Link>
          <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                blogs={blogs}
                loading={loading}
                error={error}
                onRetry={loadBlogs}
                onDelete={handleDelete}
              />
            }
          />
          <Route path="/blog/:id" element={<BlogDetail onDelete={handleDelete} />} />
          <Route path="/new" element={<BlogForm onSave={handleSave} />} />
          <Route path="/edit/:id" element={<BlogForm onSave={handleSave} />} />
          <Route
            path="*"
            element={
              <Message
                emoji="🧭"
                title="Page not found"
                text="That page doesn't exist."
                action={<Link className="btn btn-primary" to="/">Back to all blogs</Link>}
              />
            }
          />
        </Routes>
      </main>

      <Toasts toasts={toasts} />
    </>
  );
}
