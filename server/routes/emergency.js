const express = require('express');
const Emergency = require('../models/Emergency');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/roleAuth');

const router = express.Router();

// @route   GET /api/emergency
// @desc    Get all active emergencies (Public)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const emergencies = await Emergency.find({ isActive: true })
            .sort({ createdAt: -1 })
            .limit(20);

        res.status(200).json({
            success: true,
            count: emergencies.length,
            data: emergencies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching emergencies',
            error: error.message
        });
    }
});

// @route   GET /api/emergency/all
// @desc    Get all emergencies including inactive (Admin only)
// @access  Private/Admin
router.get('/all', protect, adminOnly, async (req, res) => {
    try {
        const emergencies = await Emergency.find()
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: emergencies.length,
            data: emergencies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching emergencies',
            error: error.message
        });
    }
});

// @route   POST /api/emergency
// @desc    Create emergency/SOS
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { title, description, type, severity, location, contactNumber } = req.body;

        const emergency = await Emergency.create({
            title,
            description,
            type: type || 'sos',
            severity: severity || 'high',
            location,
            contactNumber,
            createdBy: req.user.id,
            creatorName: req.user.name
        });

        res.status(201).json({
            success: true,
            message: 'Emergency alert created successfully',
            data: emergency
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating emergency',
            error: error.message
        });
    }
});

// @route   POST /api/emergency/sos
// @desc    Quick SOS alert
// @access  Private
router.post('/sos', protect, async (req, res) => {
    try {
        const { location, contactNumber, description } = req.body;

        const emergency = await Emergency.create({
            title: `SOS Alert from ${req.user.name}`,
            description: description || 'Emergency assistance needed!',
            type: 'sos',
            severity: 'critical',
            location,
            contactNumber,
            createdBy: req.user.id,
            creatorName: req.user.name
        });

        res.status(201).json({
            success: true,
            message: 'SOS Alert sent! Help is on the way.',
            data: emergency
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error sending SOS',
            error: error.message
        });
    }
});

// @route   PUT /api/emergency/:id
// @desc    Update emergency (Admin only)
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
    try {
        const { title, description, type, severity, location, contactNumber, isActive } = req.body;

        const emergency = await Emergency.findByIdAndUpdate(
            req.params.id,
            { title, description, type, severity, location, contactNumber, isActive },
            { new: true, runValidators: true }
        );

        if (!emergency) {
            return res.status(404).json({
                success: false,
                message: 'Emergency not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Emergency updated successfully',
            data: emergency
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating emergency',
            error: error.message
        });
    }
});

// @route   DELETE /api/emergency/:id
// @desc    Delete emergency (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
    try {
        const emergency = await Emergency.findById(req.params.id);

        if (!emergency) {
            return res.status(404).json({
                success: false,
                message: 'Emergency not found'
            });
        }

        await Emergency.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Emergency deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting emergency',
            error: error.message
        });
    }
});

module.exports = router;
