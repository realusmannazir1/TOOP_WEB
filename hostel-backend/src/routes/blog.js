const express = require('express');
const BlogPost = require('../models/BlogPost');

const router = express.Router();

// Get all published blog posts
router.get('/', async (req, res) => {
  try {
    const posts = await BlogPost.find({ status: 'published' }).sort({ publishedAt: -1 });
    res.json({ posts, total: posts.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get blog post by ID
router.get('/:id', async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    // Increment views
    post.views += 1;
    await post.save();
    
    res.json({ post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create blog post (admin)
router.post('/', async (req, res) => {
  try {
    const { title, excerpt, body, category, tags } = req.body;
    const post = new BlogPost({
      title,
      slug: title.toLowerCase().replace(/\s+/g, '-'),
      excerpt,
      body,
      category,
      tags,
    });
    await post.save();
    res.status(201).json({ message: 'Blog post created', post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
