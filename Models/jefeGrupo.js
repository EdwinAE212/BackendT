const mongoose = require('mongoose');

const JefeGrupoSchema = new mongoose.Schema({
    grupo: { type: String, required: true, unique: true },
    matricula: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('JefeGrupo', JefeGrupoSchema);