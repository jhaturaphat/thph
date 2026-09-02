const route = require('express').Router();

route.use('/login',require('./login.route'));
route.use('/his/lab', require('./lab.route'));
route.use('/test', require('./test.route'));

module.exports = route;