const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const multer = require('multer');

const Grupo = require('../Models/grupo');
const Alumno = require('../Models/alumnos');
const JefeGrupo = require('../Models/jefeGrupo');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/enviar-al-jefe', upload.single('imagen'), async (req, res) => {
    try {
        const { grupoId, asunto, descripcion, carreraSeleccionada } = req.body;
        
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'edwinalonsoarmenta@gmail.com',
                pass: 'odhg vjdx ygxw rria'
            }
        });

        let correosDestino = [];

        if (grupoId === "TODOS") {
            const grupos = await Grupo.find({ carrera: carreraSeleccionada });
            const nombresGrupos = grupos.map(g => g.nombre);

            const relaciones = await JefeGrupo.find({ grupo: { $in: nombresGrupos } });
            const matriculas = relaciones.map(r => r.matricula);

            const alumnos = await Alumno.find({ Matricula: { $in: matriculas } });
            correosDestino = alumnos.map(a => a.email).filter(email => email); 
        } else {
            const grupoDoc = await Grupo.findById(grupoId);
            const relacion = await JefeGrupo.findOne({ grupo: grupoDoc.nombre });
            if (relacion) {
                const alumnoJefe = await Alumno.findOne({ Matricula: relacion.matricula });
                if (alumnoJefe?.email) correosDestino.push(alumnoJefe.email);
            }
        }

        if (correosDestino.length === 0) {
            return res.status(404).json({ message: "No se encontraron destinatarios." });
        }

        const mailOptions = {
            from: '"Administración UAS" edwinalonsoarmenta@gmail.com',
            to: correosDestino.join(','),
            subject: `AVISO GENERAL: ${asunto}`,
            html: `
                <div style="font-family: sans-serif; border: 2px solid #ffcc00; padding: 20px;">
                    <h2 style="color: #003366;">Comunicado Oficial - Carrera: ${carreraSeleccionada}</h2>
                    <p>${descripcion}</p>
                </div>`,
            attachments: req.file ? [{ filename: req.file.originalname, content: req.file.buffer }] : []
        };

        await transporter.sendMail(mailOptions);
        res.json({ message: `Aviso enviado con éxito a ${correosDestino.length} jefe(s).` });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al enviar correos masivos." });
    }
});

module.exports = router;