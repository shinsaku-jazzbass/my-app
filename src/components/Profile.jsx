function Profile() {
  return (
    <div className="auth-container profile-page">
      <h2 className="jazz-title">Biography</h2>
      <div className="profile-content">
        <p>10代でジャズの洗礼を受け、サックス（またはピアノ等）を手に取る。伝統的なビバップからコンテンポラリーなスタイルまで幅広く活動中。</p>
        <h3 style={{color: 'var(--jazz-gold)'}}>Equipments</h3>
        <ul>
          <li>Tenor Sax: Selmer Mark VI</li>
          <li>Mouthpiece: Otto Link Super Tone Master</li>
        </ul>
      </div>
    </div>
  );
}
export default Profile;