const express = require('express');
const AdminUser = require('../models/AdminUser');

const router = express.Router();

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const admin = await AdminUser.findOne({ email });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = await admin.verifyPassword(password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    admin.lastLogin = Date.now();
    await admin.save();

    res.json({
      message: 'Login successful',
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create admin user (superadmin only)
router.post('/users', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    let admin = await AdminUser.findOne({ email });
    if (admin) {
      return res.status(400).json({ error: 'Admin user already exists' });
    }

    admin = new AdminUser({
      name,
      email,
      passwordHash: password,
      role: role || 'admin',
    });

    await admin.save();

    res.status(201).json({
      message: 'Admin user created',
      admin: { id: admin._id, name: admin.name, email: admin.email },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
