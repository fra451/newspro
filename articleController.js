import pool from '../db.js';

export async function getArticles(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, title, summary, category, author, date_published AS date, image_url AS image FROM articles ORDER BY date_published DESC LIMIT 50');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to load articles.' });
  }
}

export async function getArticleById(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, title, summary, category, author, date_published AS date, image_url AS image, content FROM articles WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Article not found.' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to load the article.' });
  }
}

export async function createArticle(req, res) {
  const { title, summary, category, author, image_url, content } = req.body;
  if (!title || !summary || !category || !author || !content) {
    return res.status(400).json({ message: 'Title, summary, category, author, and content are required.' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO articles (title, summary, category, author, image_url, content) VALUES (?, ?, ?, ?, ?, ?)',
      [title, summary, category, author, image_url || '', content]
    );
    res.status(201).json({ id: result.insertId, title, summary, category, author, image: image_url, date: new Date().toISOString().split('T')[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to create article.' });
  }
}

export async function updateArticle(req, res) {
  const { title, summary, category, author, image_url, content } = req.body;
  try {
    await pool.query(
      'UPDATE articles SET title = ?, summary = ?, category = ?, author = ?, image_url = ?, content = ? WHERE id = ?',
      [title, summary, category, author, image_url || '', content, req.params.id]
    );
    res.json({ message: 'Article updated.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to update article.' });
  }
}

export async function deleteArticle(req, res) {
  try {
    await pool.query('DELETE FROM articles WHERE id = ?', [req.params.id]);
    res.json({ message: 'Article deleted.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to delete article.' });
  }
}
