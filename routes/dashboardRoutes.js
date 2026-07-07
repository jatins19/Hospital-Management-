const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Placeholder routes for dashboard
router.get('/', authenticateToken, (req, res) => {
  res.status(200).json({ message: 'Dashboard module - Get dashboard data' });
});

module.exports = router;
