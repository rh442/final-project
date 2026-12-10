const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    // define the structure of this collection
    name: String,
    riddle: String,
    answer: String,
});

module.exports = mongoose.model('users', schema, 'Users');