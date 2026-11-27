const express = require('express');
const router = express.Router();
const c = require('../controllers/publicController');

router.get('/', c.index);
router.post('/contact', c.sendMessage);

module.exports = router;