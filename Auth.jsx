import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:4000/api/auth';

function Auth() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = mode === 'login' ? 'login' : 'register';
    const body = mode === 'login' 
      ? { email, password }
      : { email, password, name };

    try {
      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      // Store token and user info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Redirect to profile
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="hero-card" style={{ alignItems: 'flex-start' }}>
        <div>
          <h2>{mode === 'login' ? 'Login to News Pro' : 'Create a new account'}</h2>
          <p style={{ color: 'var(--muted)' }}>Access saved articles, subscribe to newsletters, and manage your profile.</p>
          <form onSubmit={handleSubmit} className="form-grid" style={{ marginTop: '1.5rem', maxWidth: '28rem' }}>
            <input 
              className="input" 
              placeholder="Email" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input 
              className="input" 
              placeholder="Password" 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {mode === 'register' && (
              <input 
                className="input" 
                placeholder="Full name" 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}
            {error && <p style={{ color: '#ef4444', margin: 0 }}>{error}</p>}
            <button className="button" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
            </button>
          </form>
          <p style={{ marginTop: '1rem', color: 'var(--muted)' }}>
            {mode === 'login' ? 'Need an account?' : 'Already have an account?'}{' '}
            <button className="button" type="button" style={{ background: 'transparent', color: 'var(--accent)', borderColor: 'transparent', boxShadow: 'none', padding: 0 }} onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
              {mode === 'login' ? 'Register' : 'Login'}
            </button>
          </p>
        </div>
        <div className="panel" style={{ minWidth: '220px' }}>
          <h3>Account benefits</h3>
          <ul style={{ color: 'var(--muted)', paddingLeft: '1rem' }}>
            <li>Bookmark stories</li>
            <li>Manage subscriptions</li>
            <li>Save preferences</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Auth;
