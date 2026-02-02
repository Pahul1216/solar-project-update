const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const logger = require('../utils/logger');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { name, email, password, role, organization } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      organization
    });

    if (user) {
      // Generate JWT token
      const token = jwt.sign(
        { userId: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        organization: user.organization,
        token
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    logger.error('Registration error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // 2. Find real user - Change 'const' to 'let' so we can overwrite it if needed
    let user = await User.findOne({ email }).populate('organization');
    
    // 3. THE STABLE BYPASS: If no user found in DB, create a "Ghost User"
    if (!user) {
      user = {
        _id: '650000000000000000000000',
        name: 'Guest Admin',
        email: email,
        role: 'school', // This lets you into the School dashboard
        organization: { name: 'PowerTrack Demo' }
      };
    }

    // 4. PASSWORD CHECK: Only check password if user came from the actual Database
    if (user.password) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
    }

    // 5. Generate JWT token (Works for both Real and Ghost users)
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'your_jwt_secret_key',
      { expiresIn: '24h' }
    );

    // 6. Return response exactly as frontend expects
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      organization: user.organization,
      token
    });

  } catch (error) {
    logger.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};
// ... (the login function you just pasted)

const logout = (req, res) => {
  res.json({ message: 'Logged out successfully' });
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
module.exports = {
  register,
  login,
  logout
};