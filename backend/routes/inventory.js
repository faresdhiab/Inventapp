const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// Ajouter un objet
router.post('/', async (req, res) => {
    try {
        const item = new Item(req.body);
        await item.save();
        res.status(201).json({ message: 'Objet ajouté avec succès', item });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
});

// Récupérer tous les objets
router.get('/', async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
});

// Récupérer un objet par ID
router.get('/:id', async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ message: 'Objet non trouvé' });
        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
});

// Mettre à jour un objet
router.put('/:id', async (req, res) => {
    try {
        const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedItem) return res.status(404).json({ message: 'Objet non trouvé' });
        res.status(200).json({ message: 'Objet mis à jour', updatedItem });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
});

// Supprimer un objet
router.delete('/:id', async (req, res) => {
    try {
        const deletedItem = await Item.findByIdAndDelete(req.params.id);
        if (!deletedItem) return res.status(404).json({ message: 'Objet non trouvé' });
        res.status(200).json({ message: 'Objet supprimé' });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
});

module.exports = router;
