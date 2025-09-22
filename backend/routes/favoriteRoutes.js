import express from 'express';
import { getFavorites, addFavorite, removeFavorite } from '../controllers/favoriteController.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

// Protected routes
router.get('/', authenticateToken, getFavorites);
router.post('/routes/:routeId', authenticateToken, addFavorite);
router.delete('/routes/:routeId', authenticateToken, removeFavorite);

export default router;  // Добавьте эту строку