import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../config';

function PostForm({ user }) {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.post; // 編集データがあるか確認

  const [title, setTitle] = useState(editData?.title || '');
  const [content, setContent] = useState(editData?.content || '');
  const [image, setImage] = useState(null);
  const [youtubeUrl, setYoutubeUrl] = useState(editData?.youtube_url || '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('user_id', user.id);
    formData.append('youtube_url', youtubeUrl); // これが必要！
    if (image) formData.append('image', image);

    let url = API_BASE_URL + '/create_post.php';
    if (editData) {
      url = API_BASE_URL + '/update_post.php';
      formData.append('id', editData.id);
    }

    formData.append('youtube_url', youtubeUrl); // 追加

    await fetch(url, { method: 'POST', body: formData });
    navigate('/');
  };

  return (
    <div className="post-form-page">
      <h2 className="jazz-title">{editData ? 'Edit Note' : 'Create New Note'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} required />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        {/* <input 
            type="text" 
            placeholder="YouTube動画のURL (例: https://www.youtube.com/watch?v=...)" 
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)} 
        /> */}
        {/* PostForm.jsx の中身イメージ */}
        <input 
        type="text" 
        placeholder="YouTube動画のURL" 
        value={youtubeUrl} 
        onChange={(e) => setYoutubeUrl(e.target.value)} 
        style={{ width: '100%', marginBottom: '15px', padding: '10px' }}
        />
        <button type="submit">{editData ? 'Update' : 'Publish'}</button>
      </form>
    </div>
  );
}
export default PostForm;