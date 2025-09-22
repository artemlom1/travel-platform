import pool from '../config/db.js';

export const getAllPOIs = async () => {
    const result = await pool.query(
        'SELECT * FROM points_of_interest ORDER BY name'
    );
    return result.rows;
};

export const getPOIById = async (id) => {
    const result = await pool.query(
        'SELECT * FROM points_of_interest WHERE id = $1',
        [id]
    );
    return result.rows[0];
};

export const createPOI = async (name, description, lat, lng, type) => {
    const result = await pool.query(
        'INSERT INTO points_of_interest (name, description, lat, lng, type) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [name, description, lat, lng, type]
    );
    return result.rows[0];
};

export const updatePOI = async (id, name, description, lat, lng, type) => {
    const result = await pool.query(
        'UPDATE points_of_interest SET name = $1, description = $2, lat = $3, lng = $4, type = $5 WHERE id = $6 RETURNING *',
        [name, description, lat, lng, type, id]
    );
    return result.rows[0];
};

export const deletePOI = async (id) => {
    const result = await pool.query(
        'DELETE FROM points_of_interest WHERE id = $1 RETURNING *',
        [id]
    );
    return result.rows[0];
};

export const searchPOIs = async (query, type) => {
    let sql = 'SELECT * FROM points_of_interest WHERE 1=1';
    const params = [];
    
    if (query) {
        params.push(`%${query}%`);
        sql += ` AND (name ILIKE $${params.length} OR description ILIKE $${params.length})`;
    }
    
    if (type) {
        params.push(type);
        sql += ` AND type = $${params.length}`;
    }
    
    sql += ' ORDER BY name';
    
    const result = await pool.query(sql, params);
    return result.rows;
};