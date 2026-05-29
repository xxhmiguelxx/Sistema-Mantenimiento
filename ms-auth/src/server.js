const express = require('express');
const cors = require('cors');
require('dotenv').config();

const rutasAuth = require('./routes/auth.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', rutasAuth);

const PORT = process.env.PORT || 3004;

app.listen(PORT, () => {
    console.log("ms-auth corriendo en puerto", PORT);
});