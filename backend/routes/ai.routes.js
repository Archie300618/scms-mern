const r = require('express').Router();
const { analyze } = require('../controllers/ai.controller');
r.post('/analyze', analyze);
module.exports = r;
