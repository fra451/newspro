import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NewsCard from '../components/NewsCard.jsx';

const API_URL = 'http://localhost:4000/api';
const categories = ['Politics', 'Sports', 'Entertainment', 'Technology', 'Business', 'Health'];

function Home() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/articles`);
      if (!response.ok) throw new Error('Failed to fetch articles');
      const data = await response.json();
      setArticles(data);
    } catch (err) {
      console.error(err);
      setError('Unable to load articles. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setSubscribeStatus('sending');
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setSubscribeStatus('success');
      setEmail('');
    } catch {
      setSubscribeStatus('error');
    }
  };

  const filteredArticles = useMemo(() => {
    return articles.filter((item) => {
      const q = query.toLowerCase();
      const title = String(item?.title ?? '');
      const summary = String(item?.summary ?? '');
      const category = String(item?.category ?? '');

      const matchesQuery = q.length === 0 ||
        title.toLowerCase().includes(q) ||
        summary.toLowerCase().includes(q);

      const matchesCategory = selectedCategory === 'All' || category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, selectedCategory, articles]);

  return (
    <div className="hero">
      <div className="hero-card">
        <section>
          <div className="badge">Breaking</div>
          <h1>Latest headlines, breaking news, and fast updates.</h1>
          <p style={{ color: 'var(--muted)', maxWidth: '42rem' }}>
            News Pro delivers a polished editorial experience for readers, reporters, and admins. Explore curated stories, filter by category, and keep track of what matters.
          </p>
          <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
            <input
              className="input"
              placeholder="Search articles, topics, or authors"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <select className="select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              <option value="All">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </section>
        <section>
          <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1000&q=80" alt="Breaking news" />
        </section>
      </div>

      <section className="section">
        <div className="section-title">
          <div>
            <h2>Top stories</h2>
            <p style={{ color: 'var(--muted)' }}>Filter, save, and share the news that matters to you.</p>
          </div>
          <Link to="/admin" className="button">Open admin dashboard</Link>
        </div>
        <div className="cards-grid">
          {loading ? (
            <p>Loading articles...</p>
          ) : error ? (
            <p style={{ color: '#ef4444' }}>{error}</p>
          ) : filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))
          ) : (
            <p>No articles match your filters yet.</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="panel">
          <h3>Subscribe for insider updates</h3>
          <p style={{ color: 'var(--muted)' }}>Get curated headlines, featured articles, and special reports delivered to your inbox.</p>
          <form onSubmit={handleSubscribe} style={{ marginTop: '1rem', display: 'grid', gap: '0.85rem', maxWidth: '28rem' }}>
            <input 
              className="input" 
              placeholder="Enter your email" 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="button" type="submit" disabled={subscribeStatus === 'sending'}>
              {subscribeStatus === 'sending' ? 'Subscribing...' : subscribeStatus === 'success' ? 'Subscribed!' : 'Subscribe'}
            </button>
            {subscribeStatus === 'success' && <p style={{ color: '#10b981', margin: 0 }}>Thanks for subscribing!</p>}
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;
