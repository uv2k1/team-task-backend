const express = require('express');
const Task = require('../models/Task');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

// Get tasks (Admin sees all, member sees assigned)
router.get('/', protect, async (req, res) => {
  try {
    // Everyone sees all tasks for demo
    const tasks = await Task.find().populate('assignedTo', 'name email').populate('projectId', 'name');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create task (Admin only)
router.post('/', protect, admin, async (req, res) => {
  const { title, description, projectId, assignedTo, dueDate } = req.body;
  try {
    const task = new Task({ title, description, projectId, assignedTo, dueDate });
    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update task status and completion notes (Assigned Member or Admin)
router.put('/:id/status', protect, async (req, res) => {
  const { status, notes } = req.body;
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Ensure member is updating their own task or is admin
    if (req.user.role !== 'Admin' && (!task.assignedTo || task.assignedTo.toString() !== req.user._id.toString())) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    if (status) task.status = status;
    if (notes !== undefined) task.notes = notes;
    
    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin can assign/update full task
router.put('/:id', protect, admin, async (req, res) => {
  const { title, description, projectId, assignedTo, status, dueDate } = req.body;
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (projectId !== undefined) task.projectId = projectId;
    if (assignedTo !== undefined) task.assignedTo = assignedTo;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
