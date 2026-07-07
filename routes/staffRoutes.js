const express = require('express');
const staffController = require('../controllers/staffController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authenticateToken, authorizeRole(['admin']), staffController.getAllStaff);
router.post('/', authenticateToken, authorizeRole(['admin']), staffController.createStaff);
router.get('/department/:department', authenticateToken, staffController.getStaffByDepartment);

module.exports = router;
