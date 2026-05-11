import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = 'http://localhost:4000/api';

function Article() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArticle();
  }, [id]);

  const fetchArticle = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/articles/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          setError('Article not found');
          setArticle(null);
          return;
        }
        throw new Error('Failed to fetch article');
      }
      const data = await response.json();
      setArticle(data);
      
      // Fetch related articles from same category
      const allResponse = await fetch(`${API_URL}/articles`);
      if (allResponse.ok) {
        const allArticles = await allResponse.json();
        const relatedArticles = allArticles
          .filter((item) => item.category === data.category && item.id !== id)
          .slice(0, 3);
        setRelated(relatedArticles);
      }
    } catch (err) {
      console.error(err);
      setError('Unable to load the article. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="section">
        <p>Loading article...</p>
      </section>
    );
  }

  if (error || !article) {
    return (
      <section className="section">
        <h2>Article not found</h2>
        <p style={{ color: 'var(--muted)' }}>The story may have been removed or the link is incorrect.</p>
        <Link to="/">Back to home</Link>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="hero-card">
        <div>
          <div className="badge">{article.category}</div>
          <h1>{article.title}</h1>
          <p style={{ color: 'var(--muted)' }}>{article.author} • {article.date}</p>
          <img className="article-cover" src={article.image} alt={article.title} />
          <p style={{ marginTop: '1.25rem', lineHeight: '1.8' }}>{article.content}</p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button className="button" type="button">Share</button>
            <button className="button" type="button" style={{ background: '#10b981' }}>Bookmark</button>
          </div>
        </div>
        <aside className="panel" style={{ minWidth: '260px' }}>
          <h3>Comments</h3>
          <p style={{ color: 'var(--muted)' }}>Comments are coming soon. Sign in to add a reaction or reply.</p>
          <h3 style={{ marginTop: '1.5rem' }}>Author details</h3>
          <p><strong>{article.author}</strong></p>
          <p style={{ color: 'var(--muted)' }}>Contributor and editorial reporter.</p>
        </aside>
      </div>

      <div className="section">
        <div className="section-title">
          <h3>Related articles</h3>
        </div>
        <div className="related-grid">
          {related.map((item) => (
            <article key={item.id} className="news-card">
              <img src={item.image} alt={item.title} />
              <div>
                <div className="badge">{item.category}</div>
                <Link to={`/article/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h4>{item.title}</h4>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Article;
