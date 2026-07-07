const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Placeholder routes for Electronic Medical Records
router.get('/', authenticateToken, (req, res) => {
  res.status(200).json({ message: 'EMR module - Get all records' });
});

router.post('/', authenticateToken, (req, res) => {
  res.status(201).json({ message: 'EMR module - Create new record' });
});

module.exports = router;
