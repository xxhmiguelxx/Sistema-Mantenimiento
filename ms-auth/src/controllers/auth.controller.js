const conexion = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registrar = async (req, res) => {
    try {

        const { nombre, correo, password } = req.body;

        const hash = await bcrypt.hash(password, 10);

        await conexion.query(
            "INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)",
            [nombre, correo, hash]
        );

        res.json({ ok: true, mensaje: "Usuario creado" });

    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

const login = async (req, res) => {
    try {

        const { correo, password } = req.body;

        const [users] = await conexion.query(
            "SELECT * FROM usuarios WHERE correo = ?",
            [correo]
        );

        if (users.length === 0) {
            return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
        }

        const user = users[0];

        const valido = await bcrypt.compare(password, user.password);

        if (!valido) {
            return res.status(401).json({ ok: false, mensaje: "Password incorrecta" });
        }

        const token = jwt.sign(
    { id: user.id, rol: user.rol },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
);

        res.json({
            ok: true,
            token
        });

    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

module.exports = { registrar, login };