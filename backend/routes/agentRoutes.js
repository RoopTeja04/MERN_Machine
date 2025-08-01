const express = require('express');
const router = express.Router();
const { addAgent, getAgents, updateAgent, deleteAgent } = require('../controllers/agentController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.post('/', protect, adminOnly, addAgent);   // only admin can add agents
router.get('/', protect, adminOnly, getAgents);   // only admin can view agents
router.put('/:id', protect, adminOnly, updateAgent);
router.delete('/:id', protect, adminOnly, deleteAgent);

module.exports = router;