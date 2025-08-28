const express = require('express');
const router = express.Router();


const authController = require('../../controller/authController/authController');


router.post('/signUp', authController.Register);
router.post('/login', authController.Login);
module.exports = router;

