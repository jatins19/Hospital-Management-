const express = require('express');
const doctorController = require('../controllers/doctorController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authenticateToken, doctorController.getAllDoctors);
router.get('/:id', authenticateToken, doctorController.getDoctorById);
router.post('/', authenticateToken, doctorController.createDoctor);
router.get('/specialization/:specialization', authenticateToken, doctorController.getDoctorsBySpecialization);

module.exports = router;
