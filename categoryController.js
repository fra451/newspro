import pool from '../db.js';

export async function getCategories(req, res) {
  try {
    const [rows] = await pool.query('SELECT DISTINCT category FROM articles ORDER BY category ASC');
    res.json(rows.map((row) => row.category));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to load categories.' });
  }
}
