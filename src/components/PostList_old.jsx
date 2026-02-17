import { useEffect, useState } from 'react';

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8888/myapp/get_all_posts.php')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err));
  }, []);

  // ... (fetch部分は同じ)
return (
  <div className="feed-container">
    <div className="hero-section">
      <h1 className="jazz-title">JAZZ LIVE & NOTES</h1>
      <p>最新のライブ情報と活動記録</p>
    </div>
    
    {posts.map(post => (
      <div key={post.id} className="post-card jazz-card">
        <div className="category-tag">Live Info</div>
        <h3>{post.title}</h3>
        <p className="post-content">{post.content}</p>
        <div className="post-meta">
          <span>演奏家: {post.username}</span>
          <span>{new Date(post.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    ))}
  </div>
);
}

export default PostList;