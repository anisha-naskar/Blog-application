// All communication with JSON Server lives here.
const BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      "Can't reach the server. Make sure JSON Server is running on " + BASE
    );
  }
  if (!res.ok) {
    throw new Error(
      res.status === 404
        ? "That blog could not be found."
        : `The server responded with an error (${res.status}).`
    );
  }
  return res.json();
}

export const getBlogs = () => request("/blogs?_sort=createdAt&_order=desc");
export const getBlog = (id) => request(`/blogs/${id}`);
export const createBlog = (data) =>
  request("/blogs", {
    method: "POST",
    body: JSON.stringify({
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  });
export const updateBlog = (id, data) =>
  request(`/blogs/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ ...data, updatedAt: new Date().toISOString() }),
  });
export const deleteBlog = (id) => request(`/blogs/${id}`, { method: "DELETE" });
