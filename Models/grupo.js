const mongoose = require('mongoose');

const grupoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    carrera: { type: String, required: true },
    // AÑADE ESTA LÍNEA:
    jefeId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'alumnos' // Asegúrate de que coincida con el nombre de tu modelo de alumnos
    }
});

module.exports = mongoose.model('Grupo', grupoSchema);