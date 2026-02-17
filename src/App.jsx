import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Profile from './components/Profile';
import Schedule from './components/Schedule';
import Auth from './components/Auth';
import PostForm from './components/PostForm';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function App() {
  // ログインユーザーの状態管理（role: 'admin' などが含まれる）
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false); // メニュー開閉状態

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false); // リンククリック時に閉じる用
  

  return (
    <Router>
      <div className="app-container">
        {/* ナビゲーションバー */}
        <nav className="jazz-nav">
          <div className="nav-left">
            <Link to="/" className="nav-logo" onClick={closeMenu}>
            <img 
              src="/images/logo.png"  /* publicフォルダからの相対パス */
              alt="JAZZ CHRONICLES" 
              className="logo-img"
            />
            </Link>
          </div>

          {/* ハンバーガーアイコン */}
          <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          {/* メニュー部分 */}
          <div className={`nav-center ${isOpen ? 'open' : ''}`}>
            <ul className="nav-links">
              <li><Link to="/" onClick={closeMenu}>HOME</Link></li>
              <li><Link to="/profile" onClick={closeMenu}>PROFILE</Link></li>
              <li><Link to="/schedule" onClick={closeMenu}>SCHEDULE</Link></li>
              {user?.role === 'admin' && (
                <li><Link to="/admin" className="admin-link" onClick={closeMenu}>ADMIN</Link></li>
              )}
            </ul>
          </div>

          <div className="nav-right">
            {user ? (
              <div className="user-control">
                <span className="user-name">👤 {user.username}</span>
                <button onClick={() => { setUser(null); closeMenu(); }} className="btn-logout-nav">LOGOUT</button>
              </div>
            ) : (
              <Link to="/login" className="btn-login-nav" onClick={closeMenu}>LOGIN</Link>
            )}
          </div>
        </nav>

        {/* 各ページへのルーティング */}
        <main className="main-content">
          <Routes>
            {/* ホーム（投稿一覧）: userを渡して削除ボタン等の表示を制御 */}
            <Route path="/" element={<Home user={user} />} />
            
            <Route path="/profile" element={<Profile />} />
            
            {/* スケジュール: userを渡して追加・編集・削除を制御 */}
            <Route path="/schedule" element={<Schedule user={user} />} />
            
            {/* ログイン・新規登録 */}
            <Route path="/login" element={<Auth setUser={setUser} />} />
            
            {/* 投稿作成・編集: 管理者以外はアクセス不可 */}
            <Route 
              path="/post" 
              element={user?.role === 'admin' ? <PostForm user={user} /> : <Navigate to="/login" />} 
            />

            {/* 管理者ダッシュボード: 管理者以外はアクセス不可 */}
            <Route 
              path="/admin" 
              element={user?.role === 'admin' ? <AdminDashboard user={user} setUser={setUser} /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>

        <footer className="jazz-footer">
          <p>&copy; 2026 Jazz Chronicles. All Rights Reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;