const mongoose = require('mongoose');

const AlumnoSchema = new mongoose.Schema({
    Matricula: { type: String, required: true, unique: true },
    nombre: { type: String, required: true },
    apellido_paterno: { type: String, required: true },
    apellido_materno: { type: String, required: true },
    email: { type: String },
    telefono: { type: String },
    carrera: { type: String, required: true },
    grupo: { type: String, required: true },
    nombre_tutor: { type: String, required: true },
    apellido_paterno_tutor: { type: String, required: true },
    apellido_materno_tutor: { type: String, required: true },
    telefono_tutor: { type: String, required: true },
    email_tutor: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Alumno', AlumnoSchema);