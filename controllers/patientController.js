const db = require('../config/database');

// Get all patients
exports.getAllPatients = async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [patients] = await connection.query('SELECT * FROM patients');
    connection.release();
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching patients', error: error.message });
  }
};

// Get patient by ID
exports.getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await db.getConnection();
    const [patient] = await connection.query('SELECT * FROM patients WHERE id = ?', [id]);
    connection.release();

    if (patient.length === 0) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.status(200).json(patient[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching patient', error: error.message });
  }
};

// Create patient
exports.createPatient = async (req, res) => {
  try {
    const { user_id, first_name, last_name, date_of_birth, gender, phone, address, city, state, zip_code, blood_group, allergies, emergency_contact, emergency_phone } = req.body;
    const connection = await db.getConnection();

    await connection.query(
      'INSERT INTO patients (user_id, first_name, last_name, date_of_birth, gender, phone, address, city, state, zip_code, blood_group, allergies, emergency_contact, emergency_phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [user_id, first_name, last_name, date_of_birth, gender, phone, address, city, state, zip_code, blood_group, allergies, emergency_contact, emergency_phone]
    );
    connection.release();

    res.status(201).json({ message: 'Patient created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating patient', error: error.message });
  }
};

// Update patient
exports.updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, phone, address, city, state, zip_code, blood_group, allergies, emergency_contact, emergency_phone } = req.body;
    const connection = await db.getConnection();

    await connection.query(
      'UPDATE patients SET first_name = ?, last_name = ?, phone = ?, address = ?, city = ?, state = ?, zip_code = ?, blood_group = ?, allergies = ?, emergency_contact = ?, emergency_phone = ? WHERE id = ?',
      [first_name, last_name, phone, address, city, state, zip_code, blood_group, allergies, emergency_contact, emergency_phone, id]
    );
    connection.release();

    res.status(200).json({ message: 'Patient updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating patient', error: error.message });
  }
};

// Delete patient
exports.deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await db.getConnection();
    await connection.query('DELETE FROM patients WHERE id = ?', [id]);
    connection.release();
    res.status(200).json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting patient', error: error.message });
  }
};
