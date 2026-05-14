const express = require('express');
const Package = require('../models/Package');

const router = express.Router();

// Get all packages
router.get('/', async (req, res) => {
  try {
    const packages = await Package.find({ status: 'active' }).sort({ category: 1 });
    res.json({ packages, total: packages.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get package by ID
router.get('/:id', async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
      return res.status(404).json({ error: 'Package not found' });
    }
    res.json({ package: pkg });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get packages by category
router.get('/category/:category', async (req, res) => {
  try {
    const packages = await Package.find({
      category: req.params.category,
      status: 'active',
    });
    res.json({ packages, total: packages.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create package (admin only)
router.post('/', async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      price,
      inclusions,
      amenities,
    } = req.body;

    const pkg = new Package({
      title,
      slug: title.toLowerCase().replace(/\s+/g, '-'),
      category,
      description,
      price,
      inclusions,
      amenities,
    });

    await pkg.save();
    res.status(201).json({ message: 'Package created', package: pkg });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update package
router.put('/:id', async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json({ message: 'Package updated', package: pkg });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete package
router.delete('/:id', async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: 'Package deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
