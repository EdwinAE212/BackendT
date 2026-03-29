const mongoose = require('mongoose');

const horarioSchema = new mongoose.Schema({
    grupoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Grupo', required: true },
    clases: [
        {
            dia: { type: String, enum: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] },
            horaInicio: String,
            horaFin: String, 
            materia: String,
            maestro: String
        }
    ]
});

module.exports = mongoose.model('Horario', horarioSchema);