import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../lib/utils.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const authResponse = (user) => ({
  _id: user._id,
  displayName: user.displayName,
  email: user.email,
  token: generateToken(user._id),
});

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

// POST /api/auth/signUp (API1002)
const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      return res.status(400).json({ error: 'A valid email is required' });
    }
    if (password.length < 12) {
      return res
        .status(400)
        .json({ error: 'Password must be at least 12 characters' });
    }

    const userExists = await User.exists({ email: normalizedEmail });
    if (userExists) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const localPart = normalizedEmail.split('@')[0];
    const displayName = (
      localPart[0] + localPart[localPart.length - 1]
    ).toUpperCase();
    const user = await User.create({
      displayName,
      email: normalizedEmail,
      password,
    });

    return res.status(201).json(authResponse(user));
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ error: 'User already exists' });
    }
    return res.status(500).json({ error: 'Server error' });
  }
};

// POST /api/auth/signIn (API1001)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== 'string' ||
      !email.trim() ||
      typeof password !== 'string' ||
      !password
    ) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select(
      '+password'
    );
    const credentialsAreValid =
      user && (await bcrypt.compare(password, user.password));

    if (!credentialsAreValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    return res.status(200).json(authResponse(user));
  } catch {
    return res.status(500).json({ error: 'Server error' });
  }
};

export { statusApi, getTokenDemo, registerUser, loginUser };
