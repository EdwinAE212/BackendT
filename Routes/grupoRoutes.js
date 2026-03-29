const express = require('express');
const router = express.Router();
const Grupo = require('../Models/grupo');

router.get('/', async (req, res) => {
    try {
        const grupos = await Grupo.find().sort({ nombre: 1 });
        res.json(grupos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/por-carrera/:carreraId', async (req, res) => {
    try {
        const grupos = await Grupo.find({ carrera: req.params.carreraId });
        res.json(grupos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    const grupo = new Grupo(req.body);
    try {
        const nuevoGrupo = await grupo.save();
        res.status(201).json(nuevoGrupo);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;