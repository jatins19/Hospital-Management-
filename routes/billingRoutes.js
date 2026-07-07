const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Placeholder routes for billing management
router.get('/', authenticateToken, (req, res) => {
  res.status(200).json({ message: 'Billing module - Get all bills' });
});

router.post('/', authenticateToken, (req, res) => {
  res.status(201).json({ message: 'Billing module - Create new bill' });
});

module.exports = router;
