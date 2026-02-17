import { useState, useEffect } from 'react'
import './App.css'

function App_old() {
  // --- 状態管理 (State) ---
  const [user, setUser] = useState(null); // ログイン中のユーザー情報
  const [isRegister, setIsRegister] = useState(false); // 登録画面かログイン画面かの切り替え
  
  // 入力フォーム用
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // 投稿用
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  
  // メッセージ表示用
  const [message, setMessage] = useState('');

  // --- API通信処理 ---

  // 1. 会員登録
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8888/myapp/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      setMessage(data.message);
      if (data.status === 'success') {
        setIsRegister(false); // 登録できたらログイン画面へ
        setPassword('');
      }
    } catch (error) {
      setMessage('サーバーに接続できません');
    }
  };

  // 2. ログイン
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8888/myapp/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (data.status === 'success') {
        setUser(data.user); // ユーザー情報を保持
        setMessage('');
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage('ログインサーバーに接続できません');
    }
  };

  // 3. 新規投稿
  const handlePost = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8888/myapp/create_post.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title, 
          content, 
          user_id: user.id 
        }),
      });
      const data = await response.json();
      if (data.status === 'success') {
        alert('投稿しました！');
        setTitle('');
        setContent('');
      }
    } catch (error) {
      alert('投稿エラーが発生しました');
    }
  };

  // 4. ログアウト
  const handleLogout = () => {
    setUser(null);
    setUsername('');
    setPassword('');
    setMessage('');
  };

  // --- レンダリング (画面表示) ---

  // A. ログイン後の画面（会員専用・投稿フォーム）
  if (user) {
    return (
      <div className="container" style={{ maxWidth: '600px' }}>
        <h1>ようこそ {user.username} さん</h1>
        
        <div className="post-box">
          <h2>新規投稿</h2>
          <form onSubmit={handlePost}>
            <input 
              type="text" 
              placeholder="タイトル" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required 
            />
            <textarea 
              placeholder="本文を入力してください..." 
              value={content} 
              onChange={(e) => setContent(e.target.value)} 
              required 
            />
            <button type="submit">投稿を公開する</button>
          </form>
        </div>

        <button onClick={handleLogout} className="btn-secondary">ログアウト</button>
      </div>
    );
  }

  // B. ログイン前（登録 or ログイン フォーム）
  return (
    <div className="container">
      <h1>{isRegister ? '会員登録' : 'ログイン'}</h1>
      <form onSubmit={isRegister ? handleRegister : handleLogin}>
        <div className="form-group">
          <label>ユーザー名</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label>パスワード</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </div>
        <button type="submit">{isRegister ? 'アカウントを作成' : 'ログイン'}</button>
      </form>

      <p className="status-message">{message}</p>
      
      <button 
        onClick={() => { setIsRegister(!isRegister); setMessage(''); }} 
        className="btn-switch"
      >
        {isRegister ? 'すでにアカウントをお持ちの方' : '新しく会員登録する'}
      </button>
    </div>
  );
}

export default App_old;