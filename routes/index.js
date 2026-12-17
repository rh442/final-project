var express = require('express');
var router = express.Router();
// ...
const Jokes = require('../models/jokes');

router.get('/', async function (req, res, next) {
  // Your code goes here
  try {
    const data = await Jokes.find()
    console.log(data)
    res.render('index', {
      title: "Sphinx",
      //Jokes: data 
    })
  }
  catch (error) {
    console.log(error)
    res.send('Something went wrong')
  }


});

module.exports = router;
