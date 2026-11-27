const newsModel = require('../models/newsModel');
const galleryModel = require('../models/galleryModel');
const messageModel = require('../models/messageModel');
const { sendNotification } = require('../services/notify');

exports.index = async (req, res) => {
  try {
    const news = await newsModel.getAll();
    const gallery = await galleryModel.getAll();
    res.render('index', { news, gallery, sent: req.query.sent === '1' });
  } catch (e) {
    res.status(500).send('Ошибка загрузки страницы: ' + e.message);
  }
};

exports.sendMessage = async (req, res) => {
  const { name, email, text } = req.body;
  if (!name || !email || !text) return res.status(400).send('Заполните все поля');
  try {
    await messageModel.create(name, email, text);
    // интеграция со сторонним сервисом
    await sendNotification(`**Новое сообщение с сайта**\nИмя: ${name}\nEmail: ${email}\nТекст: ${text}`);
    res.redirect('/?sent=1#contact');
  } catch (e) {
    res.status(500).send('Ошибка: ' + e.message);
  }
};