const profileModel = require('../models/profileModel');

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function getAllProfiles(req, res, next) {
  try {
    const profiles = profileModel.getAll();
    res.status(200).json(profiles);
  } catch (err) {
    next(err);
  }
}

function getProfileById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid ID', message: 'Profile ID must be a positive integer.' });
    }

    const profile = profileModel.getById(id);
    if (!profile) {
      return res.status(404).json({ error: 'Not Found', message: `Profile with ID ${id} not found.` });
    }

    res.status(200).json(profile);
  } catch (err) {
    next(err);
  }
}

function createProfile(req, res, next) {
  try {
    const { name, email, title, bio } = req.body;
    const created = profileModel.create({
      name: name.trim(),
      email: email.trim(),
      title: title.trim(),
      bio: bio.trim()
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

function updateProfile(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid ID', message: 'Profile ID must be a positive integer.' });
    }

    const { name, email, title, bio } = req.body;
    const updated = profileModel.update(id, {
      name: name.trim(),
      email: email.trim(),
      title: title.trim(),
      bio: bio.trim()
    });

    if (!updated) {
      return res.status(404).json({ error: 'Not Found', message: `Profile with ID ${id} not found.` });
    }

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

function deleteProfile(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid ID', message: 'Profile ID must be a positive integer.' });
    }

    const deleted = profileModel.remove(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Not Found', message: `Profile with ID ${id} not found.` });
    }

    res.status(200).json({ message: `Profile with ID ${id} deleted successfully.` });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};