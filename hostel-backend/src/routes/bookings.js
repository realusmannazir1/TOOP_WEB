const express = require('express');
const Booking = require('../models/Booking');

const router = express.Router();

// Create booking
router.post('/', async (req, res) => {
  try {
    const {
      packageId,
      guestName,
      guestPhone,
      checkInDate,
      checkOutDate,
      numberOfGuests,
    } = req.body;

    const booking = new Booking({
      packageId,
      guestName,
      guestPhone,
      checkInDate,
      checkOutDate,
      numberOfGuests,
    });

    await booking.save();

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('packageId')
      .sort({ createdAt: -1 });
    res.json({ bookings, total: bookings.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
