/**const multer = require('multer');
const path = require('path');

// Configuration de multer pour stocker les fichiers dans le dossier "uploads"
const storage = multer.diskStorage({
  destination: (_req, file, cb) => {
    cb(null, 'uploads/'); // Dossier de destination
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // Nom du fichier
  }
});

// Filtre pour n'accepter que les images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true); // Accepter le fichier
  } else {
    cb(new Error('Seules les images sont autorisées !'), false); // Rejeter le fichier
  }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;**/