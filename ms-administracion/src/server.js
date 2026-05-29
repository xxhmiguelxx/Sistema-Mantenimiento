const express = require('express');
const cors = require('cors');
require('dotenv').config();

const administracionRoutes = require('./routes/administracion.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/administracion', administracionRoutes);

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(`ms-administracion corriendo en puerto ${PORT}`);
});