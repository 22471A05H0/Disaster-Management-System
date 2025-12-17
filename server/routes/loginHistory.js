const express = require('express');
const LoginHistory = require('../models/LoginHistory');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/roleAuth');

const router = express.Router();

// All routes require admin privileges
router.use(protect);
router.use(adminOnly);

// @route   GET /api/login-history
// @desc    Get all login history
// @access  Private/Admin
router.get('/', async (req, res) => {
    try {
        const history = await LoginHistory.find()
            .populate('userId', 'name email role')
            .sort({ loginTime: -1 })
            .limit(100);

        res.status(200).json({
            success: true,
            count: history.length,
            data: history
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching login history',
            error: error.message
        });
    }
});

// @route   GET /api/login-history/user/:userId
// @desc    Get login history for specific user
// @access  Private/Admin
router.get('/user/:userId', async (req, res) => {
    try {
        const history = await LoginHistory.find({ userId: req.params.userId })
            .sort({ loginTime: -1 });

        res.status(200).json({
            success: true,
            count: history.length,
            data: history
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching login history',
            error: error.message
        });
    }
});

// @route   DELETE /api/login-history/:id
// @desc    Delete login history entry
// @access  Private/Admin
router.delete('/:id', async (req, res) => {
    try {
        const entry = await LoginHistory.findById(req.params.id);

        if (!entry) {
            return res.status(404).json({
                success: false,
                message: 'Login history entry not found'
            });
        }

        await LoginHistory.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Login history entry deleted'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting login history',
            error: error.message
        });
    }
});

// @route   DELETE /api/login-history
// @desc    Clear all login history
// @access  Private/Admin
router.delete('/', async (req, res) => {
    try {
        await LoginHistory.deleteMany({});

        res.status(200).json({
            success: true,
            message: 'All login history cleared'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error clearing login history',
            error: error.message
        });
    }
});

module.exports = router;
