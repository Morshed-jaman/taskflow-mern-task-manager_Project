const asyncHandler = require('express-async-handler');
const User = require('../models/User');

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    res.status(400);
    throw new Error('Name and email are required');
  }

  if (!isValidEmail(email)) {
    res.status(400);
    throw new Error('Please provide a valid email address');
  }

  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const emailInUse = await User.findOne({
    email: email.toLowerCase().trim(),
    _id: { $ne: user._id },
  });

  if (emailInUse) {
    res.status(409);
    throw new Error('That email is already in use by another account');
  }

  user.name = name.trim();
  user.email = email.toLowerCase().trim();

  const updatedUser = await user.save();

  res.status(200).json({
    message: 'Profile updated successfully',
    user: formatUser(updatedUser),
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword || !newPassword || !confirmPassword) {
    res.status(400);
    throw new Error('Current password, new password, and confirm password are required');
  }

  if (newPassword.length < 6) {
    res.status(400);
    throw new Error('New password must be at least 6 characters');
  }

  if (newPassword !== confirmPassword) {
    res.status(400);
    throw new Error('New password and confirm password do not match');
  }

  const user = await User.findById(req.user._id).select('+password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const isMatch = await user.matchPassword(currentPassword);

  if (!isMatch) {
    res.status(400);
    throw new Error('Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.status(200).json({
    message: 'Password changed successfully',
  });
});

module.exports = {
  updateProfile,
  changePassword,
};
