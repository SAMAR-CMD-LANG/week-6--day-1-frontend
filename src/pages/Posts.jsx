import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token"); // Remove JWT token
    navigate("/"); // Redirect to login page
  };

  useEffect(() => {
    if (!token) {
      navigate("/"); // redirect to login if not logged in
      return;
    }

    const fetchPosts = async () => {
      try {
        const res = await fetch("http://localhost:3000/posts", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch posts");
        setPosts(data.posts);
      } catch (err) {
        setError(err.message);
      }
    };

    // Decode JWT to get user id
    const payload = JSON.parse(atob(token.split(".")[1]));
    setUserId(payload.id);

    fetchPosts();
  }, [token, navigate]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, body }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create post");

      setPosts([data.post, ...posts]);
      setTitle("");
      setBody("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setError(null);
    try {
      const res = await fetch(`http://localhost:3000/posts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");

      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Posts</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Body..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button type="submit">Create Post</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <div>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
          >
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            {post.user_id === userId && (
              <>
                <button onClick={() => handleDelete(post.id)}>Delete</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
