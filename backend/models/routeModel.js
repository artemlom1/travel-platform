import pool from '../config/db.js';

const getAllRoutes = async () => {
    const result = await pool.query(
        `SELECT r.*, u.username as author_name 
         FROM routes r 
         JOIN users u ON r.user_id = u.id 
         ORDER BY r.created_at DESC`
    );
    return result.rows;
};

const getRouteById = async (id) => {
    const result = await pool.query(
        `SELECT r.*, u.username as author_name
         FROM routes r
         JOIN users u ON r.user_id = u.id
         WHERE r.id = $1`,
        [id]
    );
    return result.rows[0];
};

const createRoute = async (userId, title, description, distance, duration) => {
    const result = await pool.query(
        'INSERT INTO routes (user_id, title, description, distance, duration) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [userId, title, description, distance, duration]
    );
    return result.rows[0];
};

const updateRoute = async (id, title, description, distance, duration) => {
    const result = await pool.query(
        'UPDATE routes SET title = $1, description = $2, distance = $3, duration = $4 WHERE id = $5 RETURNING *',
        [title, description, distance, duration, id]
    );
    return result.rows[0];
};

const deleteRoute = async (id) => {
    const result = await pool.query('DELETE FROM routes WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
};

export { getAllRoutes, getRouteById, createRoute, updateRoute, deleteRoute };