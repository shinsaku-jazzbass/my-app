import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PostForm({ user }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:8888/myapp/create_post.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, user_id: user.id }),
    });
    const data = await response.json();
    if (data.status === 'success') {
      navigate('/'); // 投稿後に一覧へ移動
    }
  };

  return (
    <div className="post-form-page">
      <h2>新規投稿</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="タイトル" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="内容を入力" value={content} onChange={(e) => setContent(e.target.value)} required />
        <button type="submit">公開する</button>
      </form>
    </div>
  );
}

export default PostForm;