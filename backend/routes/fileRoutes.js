const express = require('express');
const router = express.Router();
const { uploadFile, getAgentData, getAllDistributedData } = require('../controllers/fileController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');
const uploadMiddleware = require('../middlewares/uploadMiddleware');

// Upload file & distribute (Admin only)
router.post('/upload', protect, adminOnly, uploadMiddleware, uploadFile);

// Agent can view their assigned list
router.get('/my-list', protect, getAgentData);

// Admin can view all distributed data
router.get('/all', protect, adminOnly, getAllDistributedData);

module.exports = router;
