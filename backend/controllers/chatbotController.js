import { chatWithGiga } from '../models/gigachatModel.js';

export const chat = async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        const response = await chatWithGiga(message);
        res.json({ response });
    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({ error: error.message });
    }
};

export const getChatHistory = (req, res) => {
    res.json({ history: [] });
};