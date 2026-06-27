import * as authService from '../services/authService.js';

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;


    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }


    const user = await authService.registerUser({ name, email, password });

    return res.status(201).json({
      message: 'Registration successful!',
      user,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }
    const result = await authService.loginUser({ email, password });

    return res.status(200).json({
      message: 'Login successful!',
      token: result.token,
      user:  result.user,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};

export const getMe = (req, res) => {
  return res.status(200).json({ user: req.user });
};
