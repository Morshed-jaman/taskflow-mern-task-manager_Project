const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');

const PRIORITY_ORDER = {
  Low: 1,
  Medium: 2,
  High: 3,
};

const normalizeTags = (tags) => {
  if (!tags) {
    return [];
  }

  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }

  return String(tags)
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
};

const canAccessTask = (task, user) =>
  user.role === 'admin' || task.user.toString() === user._id.toString();

const getTasks = asyncHandler(async (req, res) => {
  const { search, status, priority, category, sortBy = 'createdAt', order = 'desc' } = req.query;

  const query = { user: req.user._id };

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) {
    query.status = status;
  }

  if (priority) {
    query.priority = priority;
  }

  if (category) {
    query.category = category;
  }

  const sortOrder = order === 'asc' ? 1 : -1;
  const allowedSortFields = ['createdAt', 'updatedAt', 'dueDate'];

  let tasksQuery = Task.find(query);

  if (allowedSortFields.includes(sortBy)) {
    tasksQuery = tasksQuery.sort({ [sortBy]: sortOrder });
  } else {
    tasksQuery = tasksQuery.sort({ createdAt: -1 });
  }

  let tasks = await tasksQuery;

  if (sortBy === 'priority') {
    tasks = tasks.sort((firstTask, secondTask) => {
      const firstValue = PRIORITY_ORDER[firstTask.priority] || 0;
      const secondValue = PRIORITY_ORDER[secondTask.priority] || 0;
      return order === 'asc' ? firstValue - secondValue : secondValue - firstValue;
    });
  }

  res.status(200).json({
    total: tasks.length,
    tasks,
  });
});

const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, category, dueDate, tags } = req.body;

  if (!title || !description) {
    res.status(400);
    throw new Error('Title and description are required');
  }

  const task = await Task.create({
    title: title.trim(),
    description: description.trim(),
    status,
    priority,
    category,
    dueDate: dueDate || null,
    tags: normalizeTags(tags),
    user: req.user._id,
  });

  res.status(201).json({
    message: 'Task created successfully',
    task,
  });
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (!canAccessTask(task, req.user)) {
    res.status(403);
    throw new Error('You are not allowed to view this task');
  }

  res.status(200).json({
    task,
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (!canAccessTask(task, req.user)) {
    res.status(403);
    throw new Error('You are not allowed to update this task');
  }

  const updates = req.body;

  if ('title' in updates && !String(updates.title).trim()) {
    res.status(400);
    throw new Error('Title cannot be empty');
  }

  if ('description' in updates && !String(updates.description).trim()) {
    res.status(400);
    throw new Error('Description cannot be empty');
  }

  task.title = updates.title !== undefined ? String(updates.title).trim() : task.title;
  task.description =
    updates.description !== undefined ? String(updates.description).trim() : task.description;
  task.status = updates.status || task.status;
  task.priority = updates.priority || task.priority;
  task.category = updates.category || task.category;
  task.dueDate = updates.dueDate !== undefined ? updates.dueDate || null : task.dueDate;
  task.tags = updates.tags !== undefined ? normalizeTags(updates.tags) : task.tags;

  const updatedTask = await task.save();

  res.status(200).json({
    message: 'Task updated successfully',
    task: updatedTask,
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (!canAccessTask(task, req.user)) {
    res.status(403);
    throw new Error('You are not allowed to delete this task');
  }

  await task.deleteOne();

  res.status(200).json({
    message: 'Task deleted successfully',
  });
});

module.exports = {
  getTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask,
};
