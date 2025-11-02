const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'employee'], required: true },
  job: { type: String, required: true },
  startDate: { type: Date, required: true },
  birthDate: { type: Date, required: true },
  lastName: { type: String, required: true },
  firstName: { type: String, required: true },
});



module.exports = mongoose.model('User', UserSchema);