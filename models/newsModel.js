const db = require('../database');

module.exports = {
  getAll: () => new Promise((res, rej) => {
    db.all(`SELECT * FROM news ORDER BY id DESC`, (e, rows) => e ? rej(e) : res(rows));
  }),
  create: (title, content) => new Promise((res, rej) => {
    db.run(`INSERT INTO news (title, content) VALUES (?, ?)`, [title, content], function(e) {
      e ? rej(e) : res(this.lastID);
    });
  }),
  remove: (id) => new Promise((res, rej) => {
    db.run(`DELETE FROM news WHERE id = ?`, [id], e => e ? rej(e) : res());
  })
};