import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';

function Schedule({ user }) {
  const [gigs, setGigs] = useState([]);
  const [formData, setFormData] = useState({ gig_date: '', venue: '', start_time: '', price: '', description: '' });

  const fetchGigs = async () => {
    const res = await fetch( API_BASE_URL + '/get_schedules.php');
    const data = await res.json();
    setGigs(data);
  };

  useEffect(() => { fetchGigs(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API_BASE_URL + '/add_schedule.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    setFormData({ gig_date: '', venue: '', start_time: '', price: '', description: '' });
    fetchGigs(); // 一覧を更新
  };

  return (
    <div className="container">
      <h2 className="jazz-title">LIVE SCHEDULE</h2>

      {/* ログイン時のみ表示される管理フォーム */}
      {user && (
        <div className="post-form-page" style={{ marginBottom: '40px' }}>
          <h3>スケジュールを追加</h3>
          <form onSubmit={handleSubmit}>
            <input type="date" value={formData.gig_date} onChange={(e) => setFormData({...formData, gig_date: e.target.value})} required />
            <input type="text" placeholder="会場名" value={formData.venue} onChange={(e) => setFormData({...formData, venue: e.target.value})} required />
            <input type="time" value={formData.start_time} onChange={(e) => setFormData({...formData, start_time: e.target.value})} />
            <input type="text" placeholder="料金" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
            <textarea placeholder="詳細（共演者など）" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
            <button type="submit">スケジュールを公開</button>
          </form>
        </div>
      )}

      {/* スケジュール一覧表示 */}
      <div className="schedule-list" style={{ width: '100%' }}>
        {gigs.map((gig) => (
          <div key={gig.id} className="post-card gig-card">
            <div className="gig-date">
              {gig.gig_date.replace(/-/g, '.')}
            </div>
            <div className="gig-info">
              <h3>{gig.venue}</h3>
              <p>{gig.start_time?.slice(0, 5)} START / {gig.price}</p>
              <p style={{ fontSize: '0.9rem', color: '#ccc' }}>{gig.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Schedule;