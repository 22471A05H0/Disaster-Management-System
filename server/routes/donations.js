const express = require('express');
const Donation = require('../models/Donation');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/roleAuth');

const router = express.Router();

// @route   GET /api/donations
// @desc    Get all donations (Admin only)
// @access  Private/Admin
router.get('/', protect, adminOnly, async (req, res) => {
    try {
        const donations = await Donation.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: donations.length,
            data: donations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching donations',
            error: error.message
        });
    }
});

// @route   GET /api/donations/my
// @desc    Get current user's donations
// @access  Private
router.get('/my', protect, async (req, res) => {
    try {
        const donations = await Donation.find({ userId: req.user.id }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: donations.length,
            data: donations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching donations',
            error: error.message
        });
    }
});

// @route   POST /api/donations
// @desc    Create a donation
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { donorName, email, phone, amount, donationType, message } = req.body;

        const donation = await Donation.create({
            userId: req.user.id,
            donorName: donorName || req.user.name,
            email: email || req.user.email,
            phone,
            amount,
            donationType,
            message
        });

        res.status(201).json({
            success: true,
            message: 'Donation recorded successfully',
            data: donation
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating donation',
            error: error.message
        });
    }
});

// @route   PUT /api/donations/:id
// @desc    Update donation (Admin only)
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
    try {
        const { donorName, email, phone, amount, donationType, message, status } = req.body;

        const donation = await Donation.findByIdAndUpdate(
            req.params.id,
            { donorName, email, phone, amount, donationType, message, status },
            { new: true, runValidators: true }
        );

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: 'Donation not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Donation updated successfully',
            data: donation
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating donation',
            error: error.message
        });
    }
});

// @route   DELETE /api/donations/:id
// @desc    Delete donation (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
    try {
        const donation = await Donation.findById(req.params.id);

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: 'Donation not found'
            });
        }

        await Donation.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Donation deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting donation',
            error: error.message
        });
    }
});

module.exports = router;
