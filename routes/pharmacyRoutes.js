const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Placeholder routes for pharmacy management
router.get('/', authenticateToken, (req, res) => {
  res.status(200).json({ message: 'Pharmacy module - Get all medicines' });
});

router.post('/', authenticateToken, (req, res) => {
  res.status(201).json({ message: 'Pharmacy module - Add new medicine' });
});

module.exports = router;
