import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 投稿一覧を取得する関数
  const fetchPosts = async () => {
    try {
      const response = await fetch(API_BASE_URL + '/get_all_posts.php');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
  if (!window.confirm("この投稿を削除しますか？")) return;
  
  await fetch(API_BASE_URL + '/delete_post.php', {
    method: 'POST',
    body: JSON.stringify({ id: postId })
  });
  fetchPosts(); // 再読み込み
};

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return <div className="status-message">Loading Jazz Notes...</div>;
  }

  return (
    <div className="feed-container" style={{ width: '100%' }}>
      {posts.length === 0 ? (
        <p className="status-message">No notes found.</p>
      ) : (
        posts.map((post) => (
          <article key={post.id} className="post-card">
            {/* 投稿タイトル */}
            <h3 className="jazz-title" style={{ fontSize: '1.4rem', marginBottom: '10px' }}>
              {post.title}
            </h3>

            {/* 投稿本文 */}
            <p className="post-content" style={{ lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
              {post.content}
            </p>

            {/* 添付写真がある場合に表示 */}
            {post.image_path && (
              <div className="post-image-container" style={{ marginTop: '15px' }}>
                
                <img 
                  src={`http://localhost:8888/myapp/uploads/${post.image_path}`} 
                  alt={post.title} 
                  style={{ 
                    width: '100%', 
                    maxHeight: '400px', 
                    objectFit: 'cover', 
                    borderRadius: '4px',
                    border: '1px solid var(--jazz-border)'
                  }} 
                />
              </div>
            )}

            {/* メタ情報（投稿者・日時） */}
            <div className="post-meta">
              <span>👤 {post.username}</span>
              <span>📅 {new Date(post.created_at).toLocaleDateString()}</span>
            </div>
          </article>
        ))
      )}
    </div>
  );
}

export default PostList;