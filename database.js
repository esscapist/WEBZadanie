const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    text TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);

  // Тестовые данные (добавятся только если таблицы пусты)
  db.get(`SELECT COUNT(*) as c FROM news`, (err, row) => {
    if (row && row.c === 0) {
      db.run(`INSERT INTO news (title, content) VALUES
        ('Открытие сайта', 'Мы запустили наш новый сайт!'),
        ('Новые проекты', 'В этом месяце мы запустили 5 новых проектов.')`);
    }
  });

  db.get(`SELECT COUNT(*) as c FROM gallery`, (err, row) => {
    if (row && row.c === 0) {
      db.run(`INSERT INTO gallery (title, image_url) VALUES
        ('Картинка 1', 'https://picsum.photos/id/1015/400/300'),
        ('Картинка 2', 'https://picsum.photos/id/1025/400/300'),
        ('Картинка 3', 'https://picsum.photos/id/1035/400/300'),
        ('Картинка 4', 'https://picsum.photos/id/1043/400/300')`);
    }
  });
});

module.exports = db;