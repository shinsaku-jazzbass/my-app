import { useState } from 'react'
import './App.css'
import { API_BASE_URL } from '../config';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    
    try {
      // MAMPのPHPサーバーへデータを送信
      const response = await fetch(API_BASE_URL + '/register.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        setMessage('✅ ' + data.message);
        setUsername('');
        setPassword('');
      } else {
        setMessage('❌ ' + data.message);
      }
    } catch (error) {
      setMessage('⚠️ サーバーに接続できません。MAMPが起動しているか確認してください。');
    }
  };

  return (
    <div className="container">
      <h1>会員登録</h1>
      <form onSubmit={handleRegister}>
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
        <button type="submit">アカウント作成</button>
      </form>
      {message && <p className="status-message">{message}</p>}
    </div>
  )
}

export default Register