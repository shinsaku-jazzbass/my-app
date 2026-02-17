import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';

function Schedule({ user }) {
  const [gigs, setGigs] = useState([]);
  const [editingId, setEditingId] = useState(null); // 編集中のID（nullなら新規作成）
  const [formData, setFormData] = useState({ 
    gig_date: '', 
    venue: '', 
    start_time: '', 
    price: '', 
    description: '' 
  });

  // 一覧取得
  const fetchGigs = async () => {
    try {
      const res = await fetch(API_BASE_URL + '/get_schedules.php');
      const data = await res.json();
      setGigs(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => { fetchGigs(); }, []);

  // 編集ボタンを押した時
  const handleEditClick = (gig) => {
    setEditingId(gig.id);
    setFormData({
      gig_date: gig.gig_date,
      venue: gig.venue,
      start_time: gig.start_time || '',
      price: gig.price || '',
      description: gig.description || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' }); // フォームへ誘導
  };

  // 削除ボタンを押した時
  const handleDelete = async (id) => {
    if (!window.confirm("このライブ情報を削除しますか？")) return;
    try {
      const res = await fetch(API_BASE_URL + '/delete_schedule.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) fetchGigs();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // 送信（新規・更新兼用）
  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = editingId ? '/update_schedule.php' : '/add_schedule.php';
    
    try {
      const res = await fetch(API_BASE_URL + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { ...formData, id: editingId } : formData),
      });

      if (res.ok) {
        setEditingId(null);
        setFormData({ gig_date: '', venue: '', start_time: '', price: '', description: '' });
        fetchGigs();
      }
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  return (
    <div className="container">
      <h2 className="jazz-title">LIVE SCHEDULE</h2>

      {/* 管理者用：新規追加・編集フォーム */}
      {user && (
        <div className="post-form-page" style={{ marginBottom: '40px', border: '1px solid var(--jazz-gold)', padding: '20px' }}>
          <h3 style={{ color: 'var(--jazz-gold)' }}>
            {editingId ? 'ライブ情報を編集' : '新しいスケジュールを追加'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>日付</label>
              <input type="date" value={formData.gig_date} onChange={(e) => setFormData({...formData, gig_date: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>会場</label>
              <input type="text" placeholder="Live House Name" value={formData.venue} onChange={(e) => setFormData({...formData, venue: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>時間</label>
              <input type="time" value={formData.start_time} onChange={(e) => setFormData({...formData, start_time: e.target.value})} />
            </div>
            <div className="form-group">
              <label>料金</label>
              <input type="text" placeholder="¥3,000 + 1drink" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
            </div>
            <div className="form-group">
              <label>詳細・共演者</label>
              <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
            </div>
            
            <button type="submit" className="btn-publish">
              {editingId ? '更新を保存する' : 'スケジュールを公開'}
            </button>
            
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setFormData({gig_date:'', venue:'', start_time:'', price:'', description:''}) }} className="btn-cancel" style={{ marginLeft: '10px', background: '#444' }}>
                キャンセル
              </button>
            )}
          </form>
        </div>
      )}

      {/* 一覧表示 */}
      <div className="schedule-list">
        {gigs.map((gig) => (
          <div key={gig.id} className="post-card gig-item" style={{ marginBottom: '20px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <span className="gig-date" style={{ color: 'var(--jazz-gold)', fontWeight: 'bold' }}>
                  {gig.gig_date.replace(/-/g, '.')}
                </span>
                <h3 style={{ margin: '10px 0' }}>{gig.venue}</h3>
                <p>{gig.start_time?.slice(0, 5)} START / {gig.price}</p>
                <p style={{ fontSize: '0.9rem', color: '#aaa', whiteSpace: 'pre-wrap' }}>{gig.description}</p>
              </div>

              {/* ログイン時のみ操作ボタンを表示 */}
              {user && (
                <div className="admin-actions" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button onClick={() => handleEditClick(gig)} className="btn-edit-sm">編集</button>
                  <button onClick={() => handleDelete(gig.id)} className="btn-delete-sm">削除</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Schedule;