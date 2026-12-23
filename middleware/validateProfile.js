function validateProfile(req, res, next) {
  const { name, email, title, bio } = req.body || {};

  if (!name || !email || !title || !bio) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Fields name, email, title, and bio are required.'
    });
  }

  if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof title !== 'string' ||
      typeof bio !== 'string'
  ) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'All fields (name, email, title, bio) must be strings.'
    });
  }

  if (!email.includes('@')) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Please provide a valid email address.'
    });
  }

  next();
}

module.exports = validateProfile;