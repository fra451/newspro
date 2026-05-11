import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NewsCard from '../components/NewsCard.jsx';

const API_URL = 'http://localhost:4000/api';

function Category() {
  const { slug } = useParams();
  const categoryName = slug?.charAt(0).toUpperCase() + slug?.slice(1);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArticles();
  }, [slug]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/articles`);
      if (!response.ok) throw new Error('Failed to fetch articles');
      const data = await response.json();
      // Filter articles by category (case-insensitive)
      const filtered = data.filter(
        (item) => item.category.toLowerCase() === categoryName.toLowerCase()
      );
      setArticles(filtered);
    } catch (err) {
      console.error(err);
      setError('Unable to load articles. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="section-title">
        <div>
          <h2>{categoryName} news</h2>
          <p style={{ color: 'var(--muted)' }}>Stories and updates from the {categoryName} category.</p>
        </div>
      </div>

      <div className="cards-grid">
        {loading ? (
          <p>Loading articles...</p>
        ) : error ? (
          <p style={{ color: '#ef4444' }}>{error}</p>
        ) : articles.length > 0 ? (
          articles.map((article) => <NewsCard key={article.id} article={article} />)
        ) : (
          <p>No articles found for this category yet.</p>
        )}
      </div>
    </section>
  );
}

export default Category;
