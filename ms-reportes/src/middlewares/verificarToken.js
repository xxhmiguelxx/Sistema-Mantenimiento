const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {

    const header = req.headers['authorization'];

    if (!header) {
        return res.status(401).json({ mensaje: 'Sin token' });
    }

    const token = header.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token inválido' });
    }
}

module.exports = verificarToken;