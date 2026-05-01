const express = require('express');
const Project = require('../models/Project');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

// Get all projects
router.get('/', protect, async (req, res) => {
  try {
    // Everyone sees all projects for demo
    const projects = await Project.find().populate('members', 'name email').populate('createdBy', 'name');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create project (Admin only)
router.post('/', protect, admin, async (req, res) => {
  const { name, description, members } = req.body;
  try {
    const project = new Project({
      name,
      description,
      members,
      createdBy: req.user._id
    });
    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
