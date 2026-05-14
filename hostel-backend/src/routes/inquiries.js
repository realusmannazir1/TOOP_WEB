const express = require('express');
const Inquiry = require('../models/Inquiry');
const { sendWhatsAppNotification } = require('../utils/whatsapp');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required' });
    }

    const inquiry = new Inquiry({ name, phone, email, service, message });
    await inquiry.save();

    sendWhatsAppNotification(inquiry);

    res.status(201).json({ message: 'Inquiry submitted successfully', inquiry });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json({ inquiries, total: inquiries.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ inquiry });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );
    res.json({ message: 'Inquiry updated', inquiry });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
