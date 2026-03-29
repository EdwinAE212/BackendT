const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
    usuario: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    telefono: { type: String, required: true },
    password: { type: String, required: true },
    fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admin', AdminSchema);