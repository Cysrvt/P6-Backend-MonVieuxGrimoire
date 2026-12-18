const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.signup = async (req, res, next) => {
    try {
        const hash = await bcrypt.hash(req.body.password, 10);

        const user = new User({
            email: req.body.email,
            password: hash
        });

        await user.save();

        res.status(201).json({
            message: 'Utilisateur créé !'
        });

    } catch (error) {
        console.error(error);

        if (error.code === 11000 || error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Adresse email déjà utilisée ou données invalides'
            });
        }

        res.status(500).json({
            message: 'Impossible de créer l’utilisateur'
        });
    }
};

exports.login = async (req, res, next) => {
    try {
        const user = await User.findOne({
            email: req.body.email
        });

        if (!user) {
            return res.status(401).json({
                message: 'Paire login/mot de passe incorrecte'
            });
        }

        const valid = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!valid) {
            return res.status(401).json({
                message: 'Paire login/mot de passe incorrecte'
            });
        }

        res.status(200).json({
            userId: user._id,
            token: jwt.sign(
                { userId: user._id },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            )
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Impossible de connecter l’utilisateur'
        });
    }
};