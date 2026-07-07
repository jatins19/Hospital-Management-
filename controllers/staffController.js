const db = require('../config/database');

// Get all staff
exports.getAllStaff = async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [staff] = await connection.query('SELECT * FROM staff');
    connection.release();
    res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching staff', error: error.message });
  }
};

// Create staff member
exports.createStaff = async (req, res) => {
  try {
    const { user_id, first_name, last_name, role, department, phone, shift, salary } = req.body;
    const connection = await db.getConnection();

    await connection.query(
      'INSERT INTO staff (user_id, first_name, last_name, role, department, phone, shift, salary) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [user_id, first_name, last_name, role, department, phone, shift, salary]
    );
    connection.release();

    res.status(201).json({ message: 'Staff member created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating staff', error: error.message });
  }
};

// Get staff by department
exports.getStaffByDepartment = async (req, res) => {
  try {
    const { department } = req.params;
    const connection = await db.getConnection();
    const [staff] = await connection.query('SELECT * FROM staff WHERE department = ?', [department]);
    connection.release();
    res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching staff', error: error.message });
  }
};
