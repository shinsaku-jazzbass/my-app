import { useEffect, useState } from 'react';
// useNavigate を追加して、編集ボタンでページ移動できるようにします
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, UPLOAD_URL } from '../config';

function PostList({ user }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  
  // navigate 関数を使えるように準備
  const navigate = useNavigate();

  // 投稿一覧を取得する関数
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

  const getYouTubeEmbedUrl = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) 
    ? `https://www.youtube.com/embed/${match[2]}` 
    : null;
  };

  // 投稿を削除する関数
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
        fetchPosts(); // 一覧を再読み込み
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

            {post.youtube_url && (
            <div className="video-container" style={{ marginTop: '15px', position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                <iframe
                src={getYouTubeEmbedUrl(post.youtube_url)}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '4px' }}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Embedded youtube"
                />
            </div>
            )}

            {user && user.role === 'admin' && (
            <div className="admin-actions">
                <button onClick={() => handleEdit(post.id)}>編集</button>
            </div>
            )}

            <div className="post-meta">
              <div className="post-info">
                <span>👤 {post.username}</span>
                <span style={{ marginLeft: '15px' }}>📅 {new Date(post.created_at).toLocaleDateString()}</span>
              </div>

              {/* ログイン中のみ編集・削除ボタンを表示 */}
              {user && (
                <div className="admin-actions" style={{ marginTop: '15px', textAlign: 'right' }}>
                  <button 
                    onClick={() => navigate('/post', { state: { post } })} 
                    className="btn-edit-sm"
                    style={{ marginRight: '10px' }}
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