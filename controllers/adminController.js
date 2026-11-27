const newsModel = require('../models/newsModel');
const galleryModel = require('../models/galleryModel');
const messageModel = require('../models/messageModel');

exports.loginPage = (req, res) => res.render('admin-login', { error: null });

exports.login = (req, res) => {
  const { password } = req.body;
  if (password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect('/admin');
  }
  res.render('admin-login', { error: 'Неверный пароль' });
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/admin/login'));
};

exports.panel = async (req, res) => {
  try {
    const news = await newsModel.getAll();
    const gallery = await galleryModel.getAll();
    const messages = await messageModel.getAll();
    res.render('admin-panel', { news, gallery, messages });
  } catch (e) {
    res.status(500).send('Ошибка: ' + e.message);
  }
};

exports.addNews = async (req, res) => {
  const { title, content } = req.body;
  if (title && content) await newsModel.create(title, content);
  res.redirect('/admin');
};

exports.deleteNews = async (req, res) => {
  await newsModel.remove(req.params.id);
  res.redirect('/admin');
};

exports.addGallery = async (req, res) => {
  const { title, image_url } = req.body;
  if (title && image_url) await galleryModel.create(title, image_url);
  res.redirect('/admin');
};

exports.deleteGallery = async (req, res) => {
  await galleryModel.remove(req.params.id);
  res.redirect('/admin');
};