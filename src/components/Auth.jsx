import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config';

function Auth({ setUser }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegister ? 'register.php' : 'login.php';
    const response = await fetch( API_BASE_URL + `/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    
    if (data.status === 'success') {
      if (isRegister) {
        setIsRegister(false);
        setMessage('登録完了！ログインしてください');
      } else {
        setUser(data.user);
        navigate('/'); // ログイン成功でホームへ
      }
    } else {
      setMessage(data.message);
    }
  };

  return (
    <div className="auth-container">
      <h1>{isRegister ? '会員登録' : 'ログイン'}</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="ユーザー名" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="パスワード" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">{isRegister ? 'アカウント作成' : 'ログイン'}</button>
      </form>
      <p className="status-message">{message}</p>
      <button className="btn-switch" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'ログイン画面へ' : '新規登録はこちら'}
      </button>
    </div>
  );
}

export default Auth;