import { Link } from 'react-router-dom';

function AdminDashboard({ user }) {
  if (!user) return <div className="container">アクセス権限がありません。</div>;

  return (
    <div className="container">
      <h2 className="jazz-title">Admin Dashboard</h2>
      <div className="admin-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        
        <div className="post-card">
          <h3>📝 Posts</h3>
          <p>新着記事の投稿や、過去の演奏日記の編集</p>
          <Link to="/post" className="btn-edit-sm">新規投稿を作成</Link>
        </div>

        <div className="post-card">
          <h3>📅 Schedule</h3>
          <p>ライブ予定の追加・修正・削除</p>
          <Link to="/schedule" className="btn-edit-sm">スケジュール管理</Link>
        </div>

        <div className="post-card">
          <h3>👤 Profile</h3>
          <p>自己紹介や使用機材の情報を更新</p>
          <button className="btn-edit-sm" disabled>プロフ編集（次に追加）</button>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;