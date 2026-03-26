import { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("");

  const fetchPosts = () => {
    axios.get("https://dummyjson.com/posts")
      .then((res) => {
        setPosts(res.data.posts);
        setFiltered(res.data.posts);
      })
      .catch(() => {
        alert("Error fetching posts");
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilter = (e) => {
    const value = e.target.value;
    setCategory(value);

    if (value === "") {
      setFiltered(posts);
    } else {
      setFiltered(posts.filter((p) => p.userId == value));
    }
  };

  return (
    <div>
      <h2>Fake API Posts</h2>

      <select onChange={handleFilter}>
        <option value="">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
      </select>

      <button onClick={fetchPosts}>Refresh</button>

      {filtered.map((post) => (
        <div key={post.id} className="card">
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;