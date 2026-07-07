const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Placeholder routes for laboratory management
router.get('/', authenticateToken, (req, res) => {
  res.status(200).json({ message: 'Laboratory module - Get all tests' });
});

router.post('/', authenticateToken, (req, res) => {
  res.status(201).json({ message: 'Laboratory module - Add new test' });
});

module.exports = router;
