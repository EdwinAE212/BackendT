const mongoose = require('mongoose');

const maestroSchema = new mongoose.Schema({
    nombreCompleto: { type: String, required: true }
});

module.exports = mongoose.model('Maestro', maestroSchema);