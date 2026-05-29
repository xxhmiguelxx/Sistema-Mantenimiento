const express = require('express');
const cors = require('cors');
require('dotenv').config();

const rutasAnalitica = require('./routes/analitica.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/analitica', rutasAnalitica);

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
    console.log(`ms-analitica corriendo en puerto ${PORT}`);
});