const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    // define the structure of this collection
    name: String,
    riddle: String,
    answer: String,
    jokeType: String,
    createdAt: Date,
});

module.exports = mongoose.model('Jokes', schema);