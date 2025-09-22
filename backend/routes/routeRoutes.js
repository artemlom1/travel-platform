import express from 'express';
import { getRoutes, getRoute, postRoute, updateRoute, deleteRoute } from '../controllers/routeController.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

router.get('/', getRoutes);
router.get('/:id', getRoute);
router.post('/', authenticateToken, postRoute);
router.put('/:id', authenticateToken, updateRoute);
router.delete('/:id', authenticateToken, deleteRoute);

export default router;