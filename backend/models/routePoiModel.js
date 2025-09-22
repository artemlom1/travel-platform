import pool from '../config/db.js';

export const addPOIToRoute = async (routeId, poiId, order) => {
  const r = await pool.query('SELECT id FROM routes WHERE id = $1', [routeId]);
  if (!r.rows.length) throw new Error('Route not found');
  const p = await pool.query('SELECT id FROM points_of_interest WHERE id = $1', [poiId]);
  if (!p.rows.length) throw new Error('Point of interest not found');
  const ex = await pool.query(
    'SELECT * FROM route_pois WHERE route_id = $1 AND poi_id = $2',
    [routeId, poiId]
  );
  if (ex.rows.length) throw new Error('POI already added to this route');
  const result = await pool.query(
    'INSERT INTO route_pois (route_id, poi_id, "order") VALUES ($1, $2, $3) RETURNING *',
    [routeId, poiId, order]
  );
  return result.rows[0];
};

export const getRoutePOIs = async (routeId) => {
  const result = await pool.query(
    `SELECT rp.*, p.name, p.description, p.lat, p.lng, p.type 
       FROM route_pois rp 
       JOIN points_of_interest p ON rp.poi_id = p.id 
      WHERE rp.route_id = $1 
      ORDER BY rp."order"`,
    [routeId]
  );
  return result.rows;
};

export const updatePOIOrder = async (routeId, poiId, order) => {
  const result = await pool.query(
    'UPDATE route_pois SET "order" = $1 WHERE route_id = $2 AND poi_id = $3 RETURNING *',
    [order, routeId, poiId]
  );
  return result.rows[0];
};

export const removePOIFromRoute = async (routeId, poiId) => {
  const result = await pool.query(
    'DELETE FROM route_pois WHERE route_id = $1 AND poi_id = $2 RETURNING *',
    [routeId, poiId]
  );
  return result.rows[0];
};