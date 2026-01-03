const express = require('express');
const { getAllSkills, createSkill } = require('../controllers/skillController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/skills
// @desc    Get all skills
// @access  Public
router.get('/', getAllSkills);

// @route   POST /api/skills
// @desc    Create a new skill
// @access  Private
router.post('/', auth, createSkill);

module.exports = router;