import express from 'express';
import { getRouteReviews, createReview } from '../controllers/reviewController.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

router.get('/routes/:routeId/reviews', getRouteReviews);
router.post('/routes/:routeId/reviews', authenticateToken, createReview);

export default router;