const express = require('express');
const { createReview, getUserReviews } = require('../controllers/reviewController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/reviews
// @desc    Create a new review
// @access  Private
router.post('/', auth, createReview);

// @route   GET /api/reviews/:userId
// @desc    Get user's reviews
// @access  Public
router.get('/:userId', getUserReviews);

module.exports = router;