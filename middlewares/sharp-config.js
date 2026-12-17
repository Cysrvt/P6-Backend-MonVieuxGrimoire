const sharp = require('sharp');
const path = require('path');
const crypto = require('crypto');

module.exports = async (req, res, next) => {
    if (!req.file) {
        return next();
    }

    try {
        const metadata = await sharp(req.file.buffer).metadata();

        const allowedFormats = ['jpeg', 'png', 'webp'];

        if (!allowedFormats.includes(metadata.format)) {
            return res.status(400).json({
                message: 'Format d’image non autorisé'
            });
        }

        const filename = crypto.randomUUID() + '.webp';

        await sharp(req.file.buffer)
            .rotate()
            .resize({
                width: 800,
                height: 1200,
                fit: 'inside',
                withoutEnlargement: true
            })
            .webp({ quality: 80 })
            .toFile(path.join(__dirname, '../images', filename));

        req.file.filename = filename;

        next();

    } catch (error) {
        res.status(400).json({
            message: 'Impossible de traiter cette image'
        });
    }
};