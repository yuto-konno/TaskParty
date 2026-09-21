import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { generateToken } from '../lib/utils.js';

const statusApi = async (req, res) => {
  try {
    res.json({ api: 'Group8-API-OK' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getTokenDemo = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');

    if (user && (await bcrypt.compare(password, user.password))) {
      return res.status(200).json({
        _id: user._id,
        displayName: user.displayName,
        email: user.email,
        token: generateToken(user._id),
      });
    }
    res.status(401).json({ error: 'Invalid email or password' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { statusApi, getTokenDemo };
