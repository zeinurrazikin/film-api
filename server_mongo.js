require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database.js');
const movie = require('./models/movies.js');
const Movie = require('./models/movies.js');
const director = require('./models/director.js');
const Director = require('./models/director.js');

connectDB();

const app = express();
const PORT = process.env.PORT || 3300;

app.use(cors());
app.use(express.json());

// ROUTES
app.get('/status', (req, res) => {
    res.json({ ok: true, service: 'film-api'});
});

// GET /movies - Menggunakan Monggoose find()
app.get('/movies', async (req, res, next) => {
    try {
        const movies = await movie.find({});
        res.json(movies);
    } catch (err) {
        next(err);
    }
});

// GET /movies/:id - Menggunakan Mongoose findById()
app.get('/movies/:id', async (req, res, next) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ error: 'Film tidak ditemukan' });
        }
        res.json(movie);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ error: 'Format ID tidak valid' });
        }
        next(err);
    }
});

// POST /movies - Menggunakan Mongoose save()
app.post('/movies', async (req, res, next) => {
    try {
        const newmovie = new movie({
            title: req.body.title,
            director: req.body.director,
            year: req.body.year
        });
        const savedmovie = await newmovie.save();
        res.status(201).json(savedmovie);
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: err.message });
        }
        next (err);
    }
});

// PUT /movies/:id - Menggunakan Mongoose findByIdAndUpdate()
app.put('/movies/:id', async (req, res, next) => {
    try {
        const {title, director, year} = req.body;
        if (!title || !director || !year) {
            return res.status(400).json({ error: 'title, director, dan year wajib diisi' });
        }

        const updatedmovie = await movie.findByIdAndUpdate(
            req.params.id,
            { title, director, year },
            { new: true, runValidators: true }
        );
        if (!updatedmovie) {
            return res.status(404).json({ error: 'Film tidak ditemukan' });
        }
        res.json(updatedmovie);
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: err.message });
        }
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Format ID tidak valid' });
        }
        next(err);
    }
});

// DELETE /movies/:id - Menggunakan Mongoose findByIdAndDelete()
app.delete('/movies/:id', async (req, res, next) => {
    try {
        const deletedmovie = await movie.findByIdAndDelete(req.params.id);
        if (!deletedmovie) {
            return res.status(404).json({ error: 'Film tidak ditemukan' });
        }
        res.status(204).send();
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Format ID tidak valid' });
        }
        next(err);
    }
});

// DIRECTOR
app.get('/director', async (req, res, next) => {
    try {
        const directors = await director.find({});
        res.json(directors);
    } catch (err) {
        next(err);
    }
});

// GET /director/:id - Menggunakan Mongoose findById()
app.get('/director/:id', async (req, res, next) => {
    try {
        const directorData = await director.findById(req.params.id);
        if (!directorData) {
            return res.status(404).json({ error: 'Director tidak ditemukan' });
        }
        res.json(directorData);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ error: 'Format ID tidak valid' });
        }
        next(err);
    }
});

// POST /director - Menggunakan Mongoose save()
app.post('/director', async (req, res, next) => {
    try {
        const newDirector = new director({
            name: req.body.name,
            birthdate: req.body.birthdate
        });
        const savedDirector = await newDirector.save();
        res.status(201).json(savedDirector);
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: err.message });
        }
        next (err);
    }   
});

// PUT /director/:id - Menggunakan Mongoose findByIdAndUpdate()
app.put('/director/:id', async (req, res, next) => {
    try {
        const {name, birthdate} = req.body;
        if (!name || !birthdate) {
            return res.status(400).json({ error: 'name dan birthdate wajib diisi' });
        }
        const updatedDirector = await Director.findByIdAndUpdate(
            req.params.id,
            { name, birthdate },
            { new: true, runValidators: true }
        );
        if (!updatedDirector) {
            return res.status(404).json({ error: 'Director tidak ditemukan' });
        }
        res.json(updatedDirector);
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: err.message });
        }
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Format ID tidak valid' });
        }  
        next(err);
    }
});

// DELETE /director/:id - Menggunakan Mongoose findByIdAndDelete()
app.delete('/director/:id', async (req, res, next) => {
    try {
        const deletedDirector = await director.findByIdAndDelete(req.params.id);
        if (!deletedDirector) {
            return res.status(404).json({ error: 'Director tidak ditemukan' });
        }
        res.status(204).send();
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Format ID tidak valid' });
        }
        next(err);
    }
});

// Fallback 404
app.use((req, res,) => {
  res.status(404).json({ message: "Rute tidak ditemukan" });
});

// Error handler 
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Terjadi kesalahan pada server" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan pada http://localhost:${PORT}`);
});


