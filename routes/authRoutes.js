const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @desc    Register a new user
// @route   POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password, // Note: In production, you must hash this password!
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    // Check if user exists AND password matches
    if (user && user.password === password) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        address: user.address, // Include address in login response
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Update User Profile & Address
// @route   PUT /api/auth/profile
router.put('/profile', async (req, res) => {
  try {
    const user = await User.findById(req.body._id);

    if (user) {
      // 1. Update Basic Info
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      
      // Only update password if user typed a new one
      if (req.body.password) {
        user.password = req.body.password; 
      }
      
      // 2. Update Address (Handle nested object)
      user.address = {
        street: req.body.address?.street || user.address?.street || '',
        city: req.body.address?.city || user.address?.city || '',
        phone: req.body.address?.phone || user.address?.phone || ''
      };

      const updatedUser = await user.save();

      // Return the fresh data so Frontend can update localStorage
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        isAdmin: updatedUser.isAdmin,
        address: updatedUser.address,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});
// @desc    Make a user Admin (Secret Route)
// @route   GET /api/auth/make-admin/:email
module.exports = router;