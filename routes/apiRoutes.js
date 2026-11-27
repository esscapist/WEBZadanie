const express = require('express');
const router = express.Router();
const c = require('../controllers/apiController');

router.get('/news', c.getNews);
router.get('/gallery', c.getGallery);

module.exports = router;