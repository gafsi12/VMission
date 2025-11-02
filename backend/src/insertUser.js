const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/vmission', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('MongoDB connection error:', err));

// Define the User Schema and Model
const userSchema = new mongoose.Schema({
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

const User = mongoose.model('User', userSchema);

// Hash password and insert user
const insertUser = async () => {
  const password = 'yos'; // The password you want to hash
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    username: 'yosra', // Replace with desired username
    email: 'yosra@example.com', // Replace with the user's email
    password: hashedPassword, // Use the hashed password
    role: 'employee', // Set the role to 'admin' or 'employee'
    jobTitle: 'developer',
    startDate: new Date('2021-10-20'), // Convert to Date object
    birthDate: new Date('1999-10-20'), // Convert to Date object
    lastName: 'Gafsi',
    firstName: 'Islem',
});


  await newUser.save();
  console.log('User inserted successfully');
  mongoose.connection.close();
};

insertUser();