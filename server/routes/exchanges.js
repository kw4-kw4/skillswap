const express = require('express');
const { createExchange, getUserExchanges, updateExchangeStatus } = require('../controllers/exchangeController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/exchanges
// @desc    Create a new exchange request
// @access  Private
router.post('/', auth, createExchange);

// @route   GET /api/exchanges
// @desc    Get user's exchanges
// @access  Private
router.get('/', auth, getUserExchanges);

// @route   PUT /api/exchanges/:id
// @desc    Update exchange status
// @access  Private
router.put('/:id', auth, updateExchangeStatus);

module.exports = router;