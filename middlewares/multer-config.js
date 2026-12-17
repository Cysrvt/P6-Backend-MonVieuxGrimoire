const multer = require('multer');

const storage = multer.memoryStorage();

const MIME_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp'
];

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, callback) => {
        if (MIME_TYPES.includes(file.mimetype)) {
            callback(null, true);
        } else {
            callback(new Error('Format d’image non autorisé'));
        }
    }
}).single('image');

module.exports = (req, res, next) => {
    upload(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                message: error.message
            });
        }

        next();
    });
};