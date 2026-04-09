const express = require('express');
const {
  getAllUsers,
  deleteUser,
  getAllTasks,
  deleteAnyTask,
  getAdminStats,
} = require('../controllers/adminController');
const protect = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

const router = express.Router();

router.use(protect, admin);

router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/tasks', getAllTasks);
router.delete('/tasks/:id', deleteAnyTask);
router.get('/stats', getAdminStats);

module.exports = router;
