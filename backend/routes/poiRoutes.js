import express from 'express';
import authenticateToken from '../middleware/auth.js';
import {
    getPOIs,
    getPOI,
    createPOI,
    updatePOI,
    deletePOI
} from '../controllers/poiController.js';

const router = express.Router();

// Public routes
router.get('/', getPOIs);
router.get('/:id', getPOI);

// Protected routes
router.post('/', authenticateToken, createPOI);
router.put('/:id', authenticateToken, updatePOI);
router.delete('/:id', authenticateToken, deletePOI);

export default router;