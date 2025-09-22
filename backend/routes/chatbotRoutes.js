import express from 'express';
import { chat, getChatHistory } from '../controllers/chatbotController.js';

const router = express.Router();

router.post('/chat', chat);
router.get('/history', getChatHistory);

export default router;