const express = require('express');
const router = express.Router();
const Maestro = require('../Models/maestro');
const Materia = require('../Models/materia');
const Horario = require('../Models/horario');

router.get('/configuracion/:carrera', async (req, res) => {
    try {
        const maestros = await Maestro.find().sort({ nombreCompleto: 1 });
        const materias = await Materia.find({ carrera: req.params.carrera }).sort({ nombre: 1 });
        res.json({ maestros, materias });
    } catch (error) {
        res.status(500).json({ message: "Error al cargar configuración" });
    }
});

router.get('/:grupoId', async (req, res) => {
    try {
        let horario = await Horario.findOne({ grupoId: req.params.grupoId });
        if (!horario) {
            return res.json({ grupoId: req.params.grupoId, clases: [] });
        }
        res.json(horario);
    } catch (error) {
        res.status(500).json({ message: "Error al cargar horario" });
    }
});

router.post('/guardar', async (req, res) => {
    const { grupoId, clases } = req.body;
    try {
        const horario = await Horario.findOneAndUpdate(
            { grupoId },
            { clases },
            { upsert: true, new: true }
        );
        res.json({ message: "Horario actualizado con éxito", horario });
    } catch (error) {
        res.status(500).json({ message: "Error al guardar horario" });
    }
});

module.exports = router;