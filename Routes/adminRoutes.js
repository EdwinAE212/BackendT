const express = require('express');
const router = express.Router();
const Admin = require('../Models/admin');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
    try {
        const { usuario, password } = req.body;
        const admin = await Admin.findOne({ usuario });
        if (!admin) return res.status(401).json({ message: "Usuario no encontrado" });

        const esValida = await bcrypt.compare(password, admin.password);
        if (!esValida) return res.status(401).json({ message: "Contraseña incorrecta" });

        const token = jwt.sign(
            { id: admin._id, usuario: admin.usuario }, 
            'TU_CLAVE_SECRETA_SUPER_SEGURA',
            { expiresIn: '8h' }
        );

        res.json({ 
            access_token: token,
            admin: { id: admin._id, usuario: admin.usuario, email: admin.email }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const admins = await Admin.find().select('-password');
        res.json(admins);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { usuario, email, telefono, password } = req.body;
        const existe = await Admin.findOne({ $or: [{ usuario }, { email }] });
        if (existe) return res.status(400).json({ message: "El usuario o email ya están registrados" });
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const nuevoAdmin = new Admin({
            usuario,
            email,
            telefono,
            password: hashedPassword
        });

        await nuevoAdmin.save();
        res.status(201).json({ message: "Administrador creado con éxito" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const admin = await Admin.findById(req.params.id).select('-password');
        if (!admin) {
            return res.status(404).json({ message: "Administrador no encontrado" });
        }
        res.json(admin);
    } catch (err) {
        res.status(500).json({ message: "Error al buscar el administrador" });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { usuario, email, telefono, password } = req.body;
        let updateData = { usuario, email, telefono };

        if (password && password.trim() !== "") {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }

        const adminEditado = await Admin.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json(adminEditado);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;