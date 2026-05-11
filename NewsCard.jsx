import { Link } from 'react-router-dom';

function NewsCard({ article }) {
  return (
    <article className="news-card">
      <img src={article.image} alt={article.title} />
      <div>
        <div className="badge">{article.category}</div>
        <Link to={`/article/${article.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>{article.title}</h3>
        </Link>
        <p style={{ color: 'var(--muted)' }}>{article.summary}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <span>{article.author}</span>
          <span>{article.date}</span>
        </div>
      </div>
    </article>
  );
}

export default NewsCard;
