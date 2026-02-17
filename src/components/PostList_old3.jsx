import { useEffect, useState } from 'react';
import { API_BASE_URL, UPLOAD_URL } from '../config';

function PostList({ user }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. 投稿一覧を取得する関数
  const fetchPosts = async () => {
    try {
      const response = await fetch(API_BASE_URL + '/get_all_posts.php');
      if (!response.ok) throw new Error('ネットワークエラー');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('読み込み失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  // 2. 投稿を削除する関数
  const handleDelete = async (postId) => {
    if (!window.confirm("この投稿を削除してもよろしいですか？")) return;

    try {
      const response = await fetch(API_BASE_URL + '/delete_post.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: postId }),
      });
      const data = await response.json();
      
      if (data.status === 'success') {
        fetchPosts(); // 一覧を再読み込みして最新状態にする
      } else {
        alert("削除に失敗しました: " + data.message);
      }
    } catch (error) {
      console.error('削除リクエストエラー:', error);
    }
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
        <p className="status-message">まだ投稿がありません。</p>
      ) : (
        posts.map((post) => (
          <article key={post.id} className="post-card">
            <h3 className="jazz-title">{post.title}</h3>
            <p className="post-content" style={{ whiteSpace: 'pre-wrap' }}>{post.content}</p>

            {/* 写真があれば表示 */}
            {post.image_path && (
              <div className="post-image-container" style={{ marginTop: '15px' }}>
                <img 
                  src={UPLOAD_URL + '/' + post.image_path} 
                  alt={post.title} 
                  style={{ width: '100%', borderRadius: '4px', border: '1px solid var(--jazz-border)' }} 
                />
              </div>
            )}

            <div className="post-meta">
              <div className="post-info">
                <span>👤 {post.username}</span>
                <span style={{ marginLeft: '15px' }}>📅 {new Date(post.created_at).toLocaleDateString()}</span>
              </div>

              {/* ログイン中のみ削除ボタンを表示 */}
              {user && (
                <div className="admin-actions">
                    <button 
                    onClick={() => navigate('/post', { state: { post } })} 
                    className="btn-edit-sm"
                    >
                    編集
                    </button>
                  <button 
                    onClick={() => handleDelete(post.id)} 
                    className="btn-delete-sm"
                  >
                    削除
                  </button>
                </div>
              )}
            </div>
          </article>
        ))
      )}
    </div>
  );
}

export default PostList;