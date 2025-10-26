const express = require('express');
const router = express.Router();
const User = require('../models/user');

// Inscription
router.post('/signup', async (req, res) => {
    try {
        const user = new User(req.body); // mot de passe en clair
        await user.save();
        res.status(201).json({ message: 'Utilisateur ajouté avec succès', user: {
            _id: user._id,
            prénom: user.prénom,
            nom: user.nom,
            email: user.email
        } });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
});

// Connexion simple
router.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password }); // vérification en clair
        if (!user) return res.status(400).json({ message: 'Email ou mot de passe incorrect' });

        res.status(200).json({ message: 'Connexion réussie', user });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
});

module.exports = router;

