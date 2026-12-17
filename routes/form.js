var express = require('express');
var router = express.Router();
// ...


router.get('/', async function (req, res, next) {
    // Your code goes here
    res.render('form')


});


module.exports = router;
