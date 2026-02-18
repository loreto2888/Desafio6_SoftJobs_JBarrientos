const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const validateBody = require('../middlewares/validateBody');
const validateToken = require('../middlewares/validateToken');
const { query } = require('../config/db');

const router = express.Router();
const SALT_ROUNDS = 10;

router.post('/usuarios', validateBody(['email', 'password', 'rol', 'lenguage']), async (req, res, next) => {
  try {
    const { email, password, rol, lenguage } = req.body;

    const existing = await query('SELECT id FROM usuarios WHERE email = $1', [email]);
    if (existing.rowCount > 0) {
      return res.status(409).json({ error: 'El email ya esta registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const { rows } = await query(
      'INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1, $2, $3, $4) RETURNING id, email, rol, lenguage',
      [email, hashedPassword, rol, lenguage],
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/login', validateBody(['email', 'password']), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: 'No se ha configurado JWT_SECRET' });
    }

    const { rows } = await query('SELECT email, password, rol, lenguage FROM usuarios WHERE email = $1', [email]);
    const user = rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Credenciales invalidas' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Credenciales invalidas' });
    }

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ token });
  } catch (error) {
    next(error);
  }
});

router.get('/usuarios', validateToken, async (req, res, next) => {
  try {
    const { email } = req.auth;
    const { rows } = await query('SELECT id, email, rol, lenguage FROM usuarios WHERE email = $1', [email]);
    const user = rows[0];

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
