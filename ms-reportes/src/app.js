const express = require('express');
const cors = require('cors');

const reporteRoutes = require('./routes/reporteRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/reportes', reporteRoutes);

module.exports = app;