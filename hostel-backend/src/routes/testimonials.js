const express = require('express');
const Testimonial = require('../models/Testimonial');

const router = express.Router();

// Get approved testimonials
router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ status: 'approved' });
    res.json({ testimonials, total: testimonials.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create testimonial
router.post('/', async (req, res) => {
  try {
    const { customerName, rating, quote } = req.body;
    const testimonial = new Testimonial({
      customerName,
      rating,
      quote,
    });
    await testimonial.save();
    res.status(201).json({ message: 'Testimonial submitted for review', testimonial });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
