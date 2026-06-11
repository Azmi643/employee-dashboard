const { getAllUsers } = require('../controller/userController');

const UserRouter = require('express').Router();

UserRouter.get('/', getAllUsers);