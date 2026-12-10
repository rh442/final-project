var express = require('express');
var router = express.Router();
// ...
const Users = require('../models/users');

router.get('/', async function (req, res, next) {
  // Your code goes here
  try {
    const data = await Users.find()
    console.log(data)
    res.render('index', { title: 'Users', Users: data })
  }
  catch (error) {
    console.log(error)
    res.send('Something went wrong')
  }


});

module.exports = router;
