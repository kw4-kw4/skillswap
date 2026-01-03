const express = require('express');
const { getProfile, updateProfile, searchUsers } = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users/:id
// @desc    Get user profile
// @access  Public
router.get('/:id', getProfile);

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, updateProfile);

// @route   GET /api/users/search
// @desc    Search users by skills
// @access  Public
router.get('/search', searchUsers);

module.exports = router;