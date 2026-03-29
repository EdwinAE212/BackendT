const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB Atlas'))
    .catch(err => console.error('Error de conexión:', err));

const alumnosRoutes = require('./Routes/alumnosRoutes'); 
app.use('/api/alumnos', alumnosRoutes);

const jefesRoutes = require('./Routes/jefeRoutes'); 
app.use('/api/jefes_grupo', jefesRoutes);

const gruposRoutes = require('./Routes/grupoRoutes');
app.use('/api/grupos', gruposRoutes);

const adminRoutes = require('./Routes/adminRoutes');
app.use('/api/admins', adminRoutes);

const emailRoutes = require('./Routes/emailRoutes');
app.use('/api/email', emailRoutes);

const horarioRoutes = require('./Routes/horarioRoutes');
app.use('/api/horarios', horarioRoutes);

app.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto: ${PORT}`);
});