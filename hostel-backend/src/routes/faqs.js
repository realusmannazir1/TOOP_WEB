const express = require('express');
const FAQ = require('../models/FAQ');

const router = express.Router();

// Get all FAQs
router.get('/', async (req, res) => {
  try {
    const faqs = await FAQ.find({ status: 'active' }).sort({ displayOrder: 1 });
    res.json({ faqs, total: faqs.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get FAQs by category
router.get('/category/:category', async (req, res) => {
  try {
    const faqs = await FAQ.find({
      category: req.params.category,
      status: 'active',
    }).sort({ displayOrder: 1 });
    res.json({ faqs, total: faqs.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create FAQ (admin)
router.post('/', async (req, res) => {
  try {
    const { question, answer, category } = req.body;
    const faq = new FAQ({ question, answer, category });
    await faq.save();
    res.status(201).json({ message: 'FAQ created', faq });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
