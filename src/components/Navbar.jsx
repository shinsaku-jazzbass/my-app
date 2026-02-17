import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">My SNS</Link>
        <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/schedule">Schedule</Link>
        {user ? (
            <>
            <Link to="/post">Post</Link>
            <button onClick={onLogout} className="btn-logout-sm">Logout</button>
            </>
        ) : (
            <Link to="/login">Login</Link>
        )}
        </div>
    </nav>
  );
}

export default Navbar;