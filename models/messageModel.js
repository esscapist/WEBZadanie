const db = require('../database');

module.exports = {
  getAll: () => new Promise((res, rej) => {
    db.all(`SELECT * FROM messages ORDER BY id DESC`, (e, rows) => e ? rej(e) : res(rows));
  }),
  create: (name, email, text) => new Promise((res, rej) => {
    db.run(`INSERT INTO messages (name, email, text) VALUES (?, ?, ?)`, [name, email, text], function(e) {
      e ? rej(e) : res(this.lastID);
    });
  })
};