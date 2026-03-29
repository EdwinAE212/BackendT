const express = require('express');
const router = express.Router();
const Alumno = require('../Models/alumnos');

// 1. OBTENER TODOS LOS ALUMNOS
router.get('/', async (req, res) => {
    try {
        const alumnos = await Alumno.find().sort({ createdAt: -1 });
        res.json(alumnos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. AGREGAR ALUMNO (Y TUTOR)
router.post('/', async (req, res) => {
    const alumno = new Alumno(req.body);
    try {
        const nuevoAlumno = await alumno.save();
        res.status(201).json(nuevoAlumno);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 3. EDITAR ALUMNO
router.put('/:id', async (req, res) => {
    try {
        const alumnoActualizado = await Alumno.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(alumnoActualizado);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 4. ELIMINAR ALUMNO
router.delete('/:id', async (req, res) => {
    try {
        await Alumno.findByIdAndDelete(req.params.id);
        res.json({ message: 'Alumno eliminado correctamente' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;