require('dotenv').config({ path: './.env' });

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const User = require('./Models/User'); // Assure-toi que l'importation est correcte

const app = express();
const PORT = process.env.PORT || 3000;

// Vérification du chargement des variables d'environnement
console.log('JWT_SECRET:', process.env.JWT_SECRET || 'Non défini');

if (!process.env.JWT_SECRET) {
    console.error('Erreur: JWT_SECRET est manquant dans le fichier .env');
    process.exit(1); // Arrête le serveur si la clé est absente
}

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads'));

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connexion à MongoDB réussie"))
  .catch(err => console.error("Erreur de connexion à MongoDB :", err));

// Routes
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    } else {
      res.status(400).send('Identifiants invalides');
    }
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).send('Erreur serveur');
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`);
});
