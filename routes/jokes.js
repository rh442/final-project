var express = require('express');
var router = express.Router();
const Jokes = require('../models/jokes')
/* GET users listing. */
router.get('/', async function (req, res, next) {
  try {
    const jokes = await Jokes.find()
    res.json(jokes)
  }
  catch (error) {
    console.log(error)
    res.statusCode = 400
    res.send('Something went wrong', error)
  }
});
//GET BY ID
router.get('/:id', async function (req, res, next) {
  try {
    console.log(req.params.id)
    const joke = await Jokes.findOne({
      _id: req.params.id
    })
    res.send(joke)
  } catch (error) {
    console.log(error)
    res.statusCode = 400
    res.send('Something went wrong', error)
  }
})
router.post('/', async function (req, res, next) {
  console.log(req.body)
  try {
    await Jokes.create({
      name: req.body.name,
      riddle: req.body.riddle,
      answer: req.body.answer,
      jokeType: req.body.jokeType,
      createdAt: new Date()
    })
    res.send("Successfully Created")
  } catch (error) {
    console.log(error)
    res.statusCode = 400
    res.send('Something went wrong', error)
  }
})

module.exports = router;
