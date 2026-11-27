const express = require('express');
const router = express.Router();
const c = require('../controllers/adminController');

function requireAuth(req, res, next) {
  if (req.session.isAdmin) return next();
  res.redirect('/admin/login');
}

router.get('/login', c.loginPage);
router.post('/login', c.login);
router.get('/logout', c.logout);

router.get('/', requireAuth, c.panel);
router.post('/news', requireAuth, c.addNews);
router.post('/news/:id/delete', requireAuth, c.deleteNews);
router.post('/gallery', requireAuth, c.addGallery);
router.post('/gallery/:id/delete', requireAuth, c.deleteGallery);

module.exports = router;