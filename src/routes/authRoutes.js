const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const {register,login,logout}=authController;


router.post('/register',register);
router.post('/login',login);
router.get('/logout',logout);

module.exports = router;