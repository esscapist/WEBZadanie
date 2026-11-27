const newsModel = require('../models/newsModel');
const galleryModel = require('../models/galleryModel');

exports.getNews = async (req, res) => {
  try {
    res.json(await newsModel.getAll());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.getGallery = async (req, res) => {
  try {
    res.json(await galleryModel.getAll());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};