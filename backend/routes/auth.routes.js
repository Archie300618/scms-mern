const r = require('express').Router();
const { signup, login, me } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
r.post('/signup', signup);
r.post('/login', login);
r.get('/me', protect, me);
module.exports = r;
