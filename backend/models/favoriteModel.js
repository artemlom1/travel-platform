import pool from '../config/db.js';

export const getUserFavorites = async (userId) => {
  const result = await pool.query(
    `SELECT r.*, u.username as author_name 
       FROM favorites f 
       JOIN routes r ON f.route_id = r.id 
       JOIN users u ON r.user_id = u.id 
      WHERE f.user_id = $1 
      ORDER BY f.created_at DESC`,
    [userId]
  );
  return result.rows;
};

export const addToFavorites = async (userId, routeId) => {
  const existing = await pool.query(
    'SELECT * FROM favorites WHERE user_id = $1 AND route_id = $2',
    [userId, routeId]
  );
  if (existing.rows.length) {
    throw new Error('Route already in favorites');
  }
  const result = await pool.query(
    'INSERT INTO favorites (user_id, route_id) VALUES ($1, $2) RETURNING *',
    [userId, routeId]
  );
  return result.rows[0];
};

export const removeFromFavorites = async (userId, routeId) => {
  const result = await pool.query(
    'DELETE FROM favorites WHERE user_id = $1 AND route_id = $2 RETURNING *',
    [userId, routeId]
  );
  return result.rows[0];
};