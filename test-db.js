const mongoose = require('mongoose');
require('dotenv').config();
const Task = require('./models/Task');
const Project = require('./models/Project');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const projects = await Project.find();
  const tasks = await Task.find();
  console.log('Projects:', projects);
  console.log('Tasks:', tasks);
  process.exit(0);
});
