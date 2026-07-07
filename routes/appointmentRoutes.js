const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/book', authenticateToken, appointmentController.bookAppointment);
router.get('/patient/:patient_id', authenticateToken, appointmentController.getAppointmentsByPatient);
router.put('/:id/status', authenticateToken, appointmentController.updateAppointmentStatus);
router.put('/:id/cancel', authenticateToken, appointmentController.cancelAppointment);

module.exports = router;
