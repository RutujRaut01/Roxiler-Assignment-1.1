const express = require('express');
const { signup, login, changePassword } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/signup', signup); // Public signup (usually for normal users, admin adds others)
router.post('/login', login);
router.post('/change-password', authenticate, changePassword);

module.exports = router;
