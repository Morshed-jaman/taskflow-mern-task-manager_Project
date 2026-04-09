const admin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Access denied. Admin only.');
  }

  next();
};

module.exports = admin;
