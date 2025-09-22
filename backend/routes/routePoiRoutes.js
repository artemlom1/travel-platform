import express from 'express';
import authenticateToken from '../middleware/auth.js';
import {
  addPOIToRoute,
  getRoutePOIs,
  updateRoutePOIOrder,
  removePOIFromRoute
} from '../controllers/routePoiController.js';

const router = express.Router();

router.get('/:routeId/pois', getRoutePOIs);
router.post('/:routeId/pois', authenticateToken, addPOIToRoute);
router.put('/:routeId/pois/:poiId', authenticateToken, updateRoutePOIOrder);
router.delete('/:routeId/pois/:poiId', authenticateToken, removePOIFromRoute);

export default router;