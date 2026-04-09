const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Task = require('../models/Task');

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });

  res.status(200).json({
    total: users.length,
    users,
  });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error('You cannot delete your own account from the admin panel');
  }

  await Task.deleteMany({ user: user._id });
  await user.deleteOne();

  res.status(200).json({
    message: 'User deleted successfully',
  });
});

const getAllTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find()
    .populate('user', 'name email role')
    .sort({ createdAt: -1 });

  res.status(200).json({
    total: tasks.length,
    tasks,
  });
});

const deleteAnyTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  await task.deleteOne();

  res.status(200).json({
    message: 'Task deleted successfully',
  });
});

const getAdminStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalTasks, completedTasks, pendingTasks, inProgressTasks, overdueTasks] =
    await Promise.all([
      User.countDocuments(),
      Task.countDocuments(),
      Task.countDocuments({ status: 'Completed' }),
      Task.countDocuments({ status: 'Pending' }),
      Task.countDocuments({ status: 'In Progress' }),
      Task.countDocuments({
        dueDate: { $lt: new Date() },
        status: { $ne: 'Completed' },
      }),
    ]);

  const totalAdmins = await User.countDocuments({ role: 'admin' });

  res.status(200).json({
    stats: {
      totalUsers,
      totalAdmins,
      totalRegularUsers: totalUsers - totalAdmins,
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      overdueTasks,
    },
  });
});

module.exports = {
  getAllUsers,
  deleteUser,
  getAllTasks,
  deleteAnyTask,
  getAdminStats,
};
