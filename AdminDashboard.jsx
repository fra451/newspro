import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:4000/api/articles';

function AdminDashboard() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ 
    title: '', 
    summary: '', 
    category: 'Politics', 
    author: '', 
    image: '', 
    content: '' 
  });
  const [editingId, setEditingId] = useState(null);

  const getAuthHeader = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  });

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setArticles(data);
    } catch (err) {
      setError('Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: getAuthHeader(),
        body: JSON.stringify({
          title: formData.title,
          summary: formData.summary,
          category: formData.category,
          author: formData.author,
          image_url: formData.image,
          content: formData.content
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save article');
      }

      setSuccess(editingId ? 'Article updated!' : 'Article created!');
      setFormData({ title: '', summary: '', category: 'Politics', author: '', image: '', content: '' });
      setEditingId(null);
      fetchArticles();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      summary: article.summary,
      category: article.category,
      author: article.author,
      image: article.image,
      content: article.content || ''
    });
    setEditingId(article.id);
    setSuccess('');
    setError('');
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getAuthHeader()
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete article');
      }

      setSuccess('Article deleted!');
      fetchArticles();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="section-title">
        <div>
          <h2>Admin dashboard</h2>
          <p style={{ color: 'var(--muted)' }}>Manage news articles, upload images, and prepare updates for publication.</p>
        </div>
      </div>

      {error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>}
      {success && <p style={{ color: '#10b981', marginBottom: '1rem' }}>{success}</p>}

      <div className="hero-card" style={{ flexDirection: 'column' }}>
        <div className="panel" style={{ width: '100%' }}>
          <h3>{editingId ? 'Edit article' : 'Add new article'}</h3>
          <form onSubmit={handleSubmit} className="form-grid" style={{ marginTop: '1rem' }}>
            <input 
              className="input" 
              placeholder="Headline" 
              value={formData.title} 
              onChange={(e) => setFormData({ ...formData, title: e.target.value })} 
              required 
            />
            <input 
              className="input" 
              placeholder="Summary" 
              value={formData.summary} 
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })} 
              required 
            />
            <input 
              className="input" 
              placeholder="Author" 
              value={formData.author} 
              onChange={(e) => setFormData({ ...formData, author: e.target.value })} 
              required 
            />
            <input 
              className="input" 
              placeholder="Image URL" 
              value={formData.image} 
              onChange={(e) => setFormData({ ...formData, image: e.target.value })} 
            />
            <select 
              className="select" 
              value={formData.category} 
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option>Politics</option>
              <option>Sports</option>
              <option>Entertainment</option>
              <option>Technology</option>
              <option>Business</option>
              <option>Health</option>
            </select>
            <textarea 
              className="input" 
              placeholder="Full article content" 
              rows="5" 
              value={formData.content} 
              onChange={(e) => setFormData({ ...formData, content: e.target.value })} 
              required 
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="button" type="submit" style={{ width: 'fit-content' }} disabled={loading}>
                {loading ? 'Saving...' : editingId ? 'Update article' : 'Create article'}
              </button>
              {editingId && (
                <button 
                  className="button" 
                  type="button" 
                  style={{ width: 'fit-content', background: '#6b7280' }} 
                  onClick={() => { setEditingId(null); setFormData({ title: '', summary: '', category: 'Politics', author: '', image: '', content: '' }); }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="panel" style={{ width: '100%' }}>
          <h3>Existing articles</h3>
          {loading && articles.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>Loading articles...</p>
          ) : articles.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>No articles yet. Create your first article above.</p>
          ) : (
            <div style={{ marginTop: '1rem', display: 'grid', gap: '0.75rem' }}>
              {articles.map((article) => (
                <div key={article.id} className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{article.title}</strong>
                    <p style={{ color: 'var(--muted)', margin: 0 }}>{article.category} • {article.author}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className="button" 
                      style={{ width: 'fit-content', padding: '0.5rem 1rem', background: '#6b7280' }}
                      onClick={() => handleEdit(article)}
                    >
                      Edit
                    </button>
                    <button 
                      className="button" 
                      style={{ width: 'fit-content', padding: '0.5rem 1rem', background: '#ef4444' }}
                      onClick={() => handleDelete(article.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;
