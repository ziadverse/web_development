import { useEffect, useState } from "react";

const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
const empty = { name: "", content: "" };

export default function App() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function request(path, options) {
    const res = await fetch(`${API}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const data = res.status === 204 ? null : await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  }

  async function run(action) {
    try {
      setError("");
      await action();
      setPosts(await request("/posts"));
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    run(async () => {});
  }, []);

  function reset() {
    setForm(empty);
    setEditingId(null);
  }

  function submit(e) {
    e.preventDefault();
    run(async () => {
      await request(editingId ? `/posts/${editingId}` : "/posts", {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(form),
      });
      reset();
    });
  }

  function edit(post) {
    setEditingId(post._id);
    setForm({ name: post.name, content: post.content });
  }

  function remove(id) {
    run(async () => {
      await request(`/posts/${id}`, { method: "DELETE" });
      if (id === editingId) reset();
    });
  }

  return (
    <main>
      <h1>Posts</h1>
      <form onSubmit={submit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        <div>
          <button>{editingId ? "Save" : "Add post"}</button>
          {editingId && (
            <button type="button" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
      </form>
      {error && <p className="error">{error}</p>}
      {posts.map((post) => (
        <article key={post._id}>
          <h2>{post.name}</h2>
          <p>{post.content}</p>
          <button onClick={() => edit(post)}>Edit</button>
          <button onClick={() => remove(post._id)}>Delete</button>
        </article>
      ))}
    </main>
  );
}
