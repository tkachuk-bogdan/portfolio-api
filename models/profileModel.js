const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'profiles.json');

function readProfiles() {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
}

function writeProfiles(profiles) {
  fs.writeFileSync(dataPath, JSON.stringify(profiles, null, 2), 'utf-8');
}

function getAll() {
  return readProfiles();
}

function getById(id) {
  const profiles = readProfiles();
  return profiles.find((p) => p.id === id) || null;
}

function create({ name, email, title, bio }) {
  const profiles = readProfiles();
  const nextId = profiles.length > 0 ? Math.max(...profiles.map((p) => p.id)) + 1 : 1;
  const newProfile = { id: nextId, name, email, title, bio };
  profiles.push(newProfile);
  writeProfiles(profiles);
  return newProfile;
}

function update(id, { name, email, title, bio }) {
  const profiles = readProfiles();
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;

  profiles[index] = { id, name, email, title, bio };
  writeProfiles(profiles);
  return profiles[index];
}

function remove(id) {
  const profiles = readProfiles();
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;

  profiles.splice(index, 1);
  writeProfiles(profiles);
  return true;
}

module.exports = { getAll, getById, create, update, remove };