import pool from '../config/db.js';

export const getReviewsByRouteId = async (routeId) => {
  const result = await pool.query(
    `SELECT r.*, u.username as author_name 
       FROM reviews r 
       JOIN users u ON r.user_id = u.id 
      WHERE r.route_id = $1 
      ORDER BY r.created_at DESC`,
    [routeId]
  );
  return result.rows;
};

export const createReview = async (userId, routeId, rating, comment) => {
  const existing = await pool.query(
    'SELECT * FROM reviews WHERE user_id = $1 AND route_id = $2',
    [userId, routeId]
  );
  if (existing.rows.length) {
    throw new Error('User already reviewed this route');
  }
  const result = await pool.query(
    'INSERT INTO reviews (user_id, route_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
    [userId, routeId, rating, comment]
  );
  return result.rows[0];
};