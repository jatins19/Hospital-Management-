const db = require('../config/database');

// Get all doctors
exports.getAllDoctors = async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [doctors] = await connection.query('SELECT * FROM doctors');
    connection.release();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctors', error: error.message });
  }
};

// Get doctor by ID
exports.getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await db.getConnection();
    const [doctor] = await connection.query('SELECT * FROM doctors WHERE id = ?', [id]);
    connection.release();

    if (doctor.length === 0) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.status(200).json(doctor[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctor', error: error.message });
  }
};

// Create doctor
exports.createDoctor = async (req, res) => {
  try {
    const { user_id, first_name, last_name, specialization, license_number, phone, email, department, available_days, available_hours } = req.body;
    const connection = await db.getConnection();

    await connection.query(
      'INSERT INTO doctors (user_id, first_name, last_name, specialization, license_number, phone, email, department, available_days, available_hours) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [user_id, first_name, last_name, specialization, license_number, phone, email, department, available_days, available_hours]
    );
    connection.release();

    res.status(201).json({ message: 'Doctor created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating doctor', error: error.message });
  }
};

// Get doctors by specialization
exports.getDoctorsBySpecialization = async (req, res) => {
  try {
    const { specialization } = req.params;
    const connection = await db.getConnection();
    const [doctors] = await connection.query('SELECT * FROM doctors WHERE specialization = ?', [specialization]);
    connection.release();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctors', error: error.message });
  }
};
