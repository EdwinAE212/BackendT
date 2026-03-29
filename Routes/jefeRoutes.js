const express = require('express');
const router = express.Router();
const JefeGrupo = require('../Models/jefeGrupo');

router.get('/', async (req, res) => {
    try {
        const jefes = await JefeGrupo.aggregate([
            {
                $lookup: {
                    from: 'alumnos',
                    localField: 'matricula',
                    foreignField: 'Matricula',
                    as: 'datosAlumno'
                }
            },
            { $unwind: '$datosAlumno' },
            {
                $project: {
                    _id: 1,
                    grupo: 1,
                    matricula: 1,
                    "datosAlumno.nombre": 1,
                    "datosAlumno.apellido_paterno": 1,
                    "datosAlumno.apellido_materno": 1,
                    "datosAlumno.telefono": 1,
                    "datosAlumno.carrera": 1
                }
            }
        ]);
        res.json(jefes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    const { grupo, matricula } = req.body;
    try {
        const jefeExistente = await JefeGrupo.findOne({ grupo: grupo });
        if (jefeExistente) {
            return res.status(400).json({ 
                message: `El grupo ${grupo} ya tiene un jefe asignado.` 
            });
        }

        const alumnoYaEsJefe = await JefeGrupo.findOne({ matricula: matricula });
        if (alumnoYaEsJefe) {
            return res.status(400).json({ message: 'Este alumno ya es jefe de otro grupo.' });
        }

        const jefe = new JefeGrupo({ grupo, matricula });
        const nuevoJefe = await jefe.save();
        res.status(201).json(nuevoJefe);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await JefeGrupo.findByIdAndDelete(req.params.id);
        res.json({ message: 'Jefe eliminado' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;