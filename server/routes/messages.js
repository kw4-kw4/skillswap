const express = require('express');
const { sendMessage, getMessages } = require('../controllers/messageController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/messages
// @desc    Send a new message
// @access  Private
router.post('/', auth, sendMessage);

// @route   GET /api/messages/:exchangeId
// @desc    Get messages for an exchange
// @access  Private
router.get('/:exchangeId', auth, getMessages);

module.exports = router;