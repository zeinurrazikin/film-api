const mongoose = require('mongoose');

const DirectorSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    birthdate: { type: Date, required: true, trim : true }
}, { timestamps: true });

const Director = mongoose.model('Director', DirectorSchema);
module.exports = Director;

