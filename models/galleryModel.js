const db = require('../database');

module.exports = {
  getAll: () => new Promise((res, rej) => {
    db.all(`SELECT * FROM gallery ORDER BY id DESC`, (e, rows) => e ? rej(e) : res(rows));
  }),
  create: (title, image_url) => new Promise((res, rej) => {
    db.run(`INSERT INTO gallery (title, image_url) VALUES (?, ?)`, [title, image_url], function(e) {
      e ? rej(e) : res(this.lastID);
    });
  }),
  remove: (id) => new Promise((res, rej) => {
    db.run(`DELETE FROM gallery WHERE id = ?`, [id], e => e ? rej(e) : res());
  })
};