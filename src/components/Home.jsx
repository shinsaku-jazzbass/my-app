import PostList from './PostList';

function Home({ user }) {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 className="jazz-title">
            <img 
              src="/images/logo.png"  /* publicフォルダからの相対パス */
              alt="JAZZ CHRONICLES" 
              className="logo-img"
            />
            </h1>
        <p className="hero-subtitle">Exploring the Soul of Improvisation</p>
      </div>
      <PostList user={user} limit={3} /> {/* 最新3件だけ表示するなどの工夫が可能 */}
    </div>
  );
}
export default Home;