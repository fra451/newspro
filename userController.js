import pool from '../db.js';

export async function getProfile(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, name, email FROM users LIMIT 1');
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User profile not found.' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to load profile.' });
  }
}
