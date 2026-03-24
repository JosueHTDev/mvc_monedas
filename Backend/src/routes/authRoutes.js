const express = require('express');
const router = express.Router();
const { login } = require('../controllers/AuthController');

// POST /api/auth/login  → público, sin token
router.post('/login', login);

module.exports = router;
