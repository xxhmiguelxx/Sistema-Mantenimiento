require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

require('./config/db');

const reportesRoutes = require('./routes/reportes.routes');

app.use(cors());
app.use(express.json());

app.use('/reportes', reportesRoutes);

app.get('/', (req, res) => {
    res.json({
        ok: true,
        mensaje: 'Microservicio funcionando'
    });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});