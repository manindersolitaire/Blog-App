const express = require('express');
const { registerController, getAllUsers, loginController } = require('../controllers/userController');

const router = express.Router()


// CREATE USER || POST

router.post('/register', registerController)

// GET ALL USERS || GET

router.get('/allUsers',getAllUsers)

// LOGIN || POST

router.post('/login',loginController)



module.exports = router;