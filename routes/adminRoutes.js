const express = require('express');
const router = express.Router();
const admin = require('../models/adminModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Example admin route to get all admins
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const adminUser = await admin.findOne({ email });
  if(adminUser) {
    const isMatch = await bcrypt.compare(password, adminUser.password);
    if(isMatch) {
      const token = jwt.sign({ id: adminUser._id }, 'your_jwt_secret', { expiresIn: '1h' });
      return res.status(200).json({ message: 'Login successful', token });
    } else {
      return res.status(401).json({ message: 'Invalid password' });
    }
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new admin({ name: 'Admin', email, password: hashedPassword });
    await newAdmin.save();
    const token = jwt.sign({ id: newAdmin._id }, 'your_jwt_secret', { expiresIn: '1h' });
    return res.status(201).json({ message: 'Admin created', token });
  }
  
});

module.exports = router;