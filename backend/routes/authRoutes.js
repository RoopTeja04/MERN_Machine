const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');
const { agentLogin } = require('../controllers/agentAuthController');

router.post('/login', login);
router.post('/agent-login', agentLogin); // Agent login

module.exports = router;
