import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Redirect to home
    navigate('/');
  };

  // If no user is logged in, show message
  if (!user) {
    return (
      <section className="section">
        <div className="section-title">
          <div>
            <h2>User profile</h2>
            <p style={{ color: 'var(--muted)' }}>Your account details, saved bookmarks, and preference settings.</p>
          </div>
        </div>
        <div className="hero-card" style={{ alignItems: 'flex-start' }}>
          <p style={{ color: 'var(--muted)' }}>Please <a href="/login" style={{ color: 'var(--accent)' }}>login</a> to view your profile.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="section-title">
        <div>
          <h2>User profile</h2>
          <p style={{ color: 'var(--muted)' }}>Your account details, saved bookmarks, and preference settings.</p>
        </div>
      </div>
      <div className="hero-card" style={{ alignItems: 'flex-start' }}>
        <div>
          <h3>{user.name}</h3>
          <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>{user.email}</p>
          <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
            <div className="panel">
              <strong>Saved articles</strong>
              <p style={{ color: 'var(--muted)' }}>3 articles bookmarked for later reading.</p>
            </div>
            <div className="panel">
              <strong>Newsletter status</strong>
              <p style={{ color: 'var(--muted)' }}>Subscribed to weekly digest.</p>
            </div>
          </div>
        </div>
        <div className="panel" style={{ minWidth: '220px' }}>
          <h3>Account actions</h3>
          <button className="button" type="button" style={{ width: '100%' }}>Edit profile</button>
          <button className="button" type="button" style={{ width: '100%', background: '#ef4444' }} onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </section>
  );
}

export default Profile;
