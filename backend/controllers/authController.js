import jwt from 'jsonwebtoken';
import { createUser, findUserByEmail } from '../models/userModel.js';
import bcrypt from 'bcryptjs';

const register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const existingUser = await findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const newUser = await createUser(username, email, password);
        const authToken = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET);
        res.status(201).json({ token: authToken, user: newUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration' });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await findUserByEmail(email);
        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const authToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
        res.json({ token: authToken, user: { id: user.id, username: user.username, email: user.email } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

export { register, login };