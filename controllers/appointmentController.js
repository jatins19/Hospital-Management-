const db = require('../config/database');

// Book appointment
exports.bookAppointment = async (req, res) => {
  try {
    const { patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit } = req.body;
    const connection = await db.getConnection();

    // Check doctor availability
    const [existingAppointments] = await connection.query(
      'SELECT * FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != "cancelled"',
      [doctor_id, appointment_date, appointment_time]
    );

    if (existingAppointments.length > 0) {
      connection.release();
      return res.status(400).json({ message: 'Doctor is not available at this time' });
    }

    await connection.query(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, status) VALUES (?, ?, ?, ?, ?, "scheduled")',
      [patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit]
    );
    connection.release();

    res.status(201).json({ message: 'Appointment booked successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error booking appointment', error: error.message });
  }
};

// Get appointments by patient ID
exports.getAppointmentsByPatient = async (req, res) => {
  try {
    const { patient_id } = req.params;
    const connection = await db.getConnection();
    const [appointments] = await connection.query(
      'SELECT a.*, d.first_name as doctor_name FROM appointments a JOIN doctors d ON a.doctor_id = d.id WHERE a.patient_id = ?',
      [patient_id]
    );
    connection.release();
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching appointments', error: error.message });
  }
};

// Update appointment status
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const connection = await db.getConnection();

    await connection.query('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
    connection.release();

    res.status(200).json({ message: 'Appointment status updated' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating appointment', error: error.message });
  }
};

// Cancel appointment
exports.cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await db.getConnection();
    await connection.query('UPDATE appointments SET status = "cancelled" WHERE id = ?', [id]);
    connection.release();
    res.status(200).json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling appointment', error: error.message });
  }
};
