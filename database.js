require("dotenv").config();
const sqlite3 = require("sqlite3").verbose();

const DBSOURCE = process.env.DB_SOURCE;

const db = new sqlite3.Database(DBSOURCE, (err) => {
  if (err) {
    console.error(err.message);
    throw err;
  } else {
    console.log("Terhubung ke basis data SQLITE.");
    db.run(
      `CREATE TABLE IF NOT EXISTS movies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            director TEXT NOT NULL,
            year INTEGER NOT NULL
        )`,
      (err) => {
        if (err) {
          /* tabel sudah ada */
        } else {
          const insert =
            "INSERT OR IGNORE INTO movies (title, director, year) VALUES (?,?,?)";
          db.run(insert, ["Inception", "Christopher Nolan", 2010]);
          db.run(insert, ["The Matrix", "The Wachowskis", 1999]);
        }
      }
    );

    db.run(
      `CREATE TABLE IF NOT EXISTS directors (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            birth_year INTEGER NOT NULL
        )`,
      (err) => {
        if (err) {
          /* tabel sudah ada */
        } else {
          const insert =
            "INSERT INTO directors (name, birth_year) VALUES (?,?)";
          db.run(insert, ["Christopher Nolan", 1970]);
          db.run(insert, ["The Wachowskis", 1965]);
        }
      }
    );

    db.run (`CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'user'
        )`, (err) => {
        if (err) {
          console.log("Gagal membuat tabel users:", err.message);
        }
      }
    );
  }
});

module.exports = db;
