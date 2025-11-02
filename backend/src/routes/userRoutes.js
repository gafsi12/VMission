/**const express = require('express');
const router = express.Router();
const authMiddleware = require('middleware/auth');
const upload = require('./config/multer');
const User = require('./Models/User');
// Exemple de route
router.get('/profile', (req, res) => {
  res.send('User profile');
});

module.exports = router; // ✅ Vérifie bien que c'est `module.exports = router`

// Mettre à jour le profil (photo et mot de passe)
router.put('/profile', authMiddleware, upload.single('photo'), async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id; // Récupéré à partir du token JWT

    // Trouver l'utilisateur
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Vérifier l'ancien mot de passe
    if (currentPassword && newPassword) {
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Mot de passe actuel incorrect' });
      }
      user.password = newPassword;
    }

    // Mettre à jour la photo si elle est fournie
    if (req.file) {
      user.photo = req.file.path; // Stocker le chemin de la photo
    }

    await user.save();
    res.status(200).json({ message: 'Profil mis à jour avec succès', user });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour du profil', error: error.message });
  }
});

module.exports = router;**/ 
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Exemple de route
router.get('/profile', (req, res) => {
  res.send('User profile');
});

module.exports = router; // ✅ Vérifie bien que c'est `module.exports = router`
