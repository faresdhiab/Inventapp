const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  service: String,
  username: String,
  email: { type: String, unique: true },
  password: String, // À améliorer plus tard avec un hash
});

module.exports = mongoose.model('User', userSchema);
