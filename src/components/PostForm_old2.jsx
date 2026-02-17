import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config';

function PostForm({ user }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // FormDataを作成（ファイルを送るための形式）
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('user_id', user.id);
    if (image) formData.append('image', image);

    const response = await fetch(API_BASE_URL + '/create_post.php', {
      method: 'POST',
      body: formData, // JSON.stringify は不要
    });

    if (response.ok) navigate('/');
  };

  return (
    <div className="post-form-page">
      <h2 className="jazz-title">Create New Note</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Write your story..." onChange={(e) => setContent(e.target.value)} required />
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '14px', color: 'var(--jazz-gold)' }}>📸 Add Photo</label>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </div>

        <button type="submit">Publish</button>
      </form>
    </div>
  );
}

export default PostForm;