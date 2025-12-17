const express = require('express');
const Volunteer = require('../models/Volunteer');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/roleAuth');

const router = express.Router();

// @route   GET /api/volunteers
// @desc    Get all volunteers (Admin only)
// @access  Private/Admin
router.get('/', protect, adminOnly, async (req, res) => {
    try {
        const volunteers = await Volunteer.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: volunteers.length,
            data: volunteers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching volunteers',
            error: error.message
        });
    }
});

// @route   GET /api/volunteers/active
// @desc    Get active volunteers count (Public)
// @access  Public
router.get('/active', async (req, res) => {
    try {
        const count = await Volunteer.countDocuments({ status: 'active' });

        res.status(200).json({
            success: true,
            count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching volunteer count',
            error: error.message
        });
    }
});

// @route   POST /api/volunteers
// @desc    Register as volunteer
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { name, email, phone, age, address, skills, availability, experience } = req.body;

        // Check if user already registered as volunteer
        const existingVolunteer = await Volunteer.findOne({
            $or: [{ userId: req.user.id }, { email }]
        });

        if (existingVolunteer) {
            return res.status(400).json({
                success: false,
                message: 'You have already registered as a volunteer'
            });
        }

        const volunteer = await Volunteer.create({
            userId: req.user.id,
            name: name || req.user.name,
            email: email || req.user.email,
            phone,
            age,
            address,
            skills,
            availability,
            experience
        });

        res.status(201).json({
            success: true,
            message: 'Thank you for volunteering! Your application is under review.',
            data: volunteer
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error registering volunteer',
            error: error.message
        });
    }
});

// @route   GET /api/volunteers/my
// @desc    Get current user's volunteer status
// @access  Private
router.get('/my', protect, async (req, res) => {
    try {
        const volunteer = await Volunteer.findOne({ userId: req.user.id });

        if (!volunteer) {
            return res.status(404).json({
                success: false,
                message: 'You are not registered as a volunteer'
            });
        }

        res.status(200).json({
            success: true,
            data: volunteer
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching volunteer status',
            error: error.message
        });
    }
});

// @route   PUT /api/volunteers/:id
// @desc    Update volunteer (Admin only)
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
    try {
        const { name, email, phone, age, address, skills, availability, experience, status } = req.body;

        const volunteer = await Volunteer.findByIdAndUpdate(
            req.params.id,
            { name, email, phone, age, address, skills, availability, experience, status },
            { new: true, runValidators: true }
        );

        if (!volunteer) {
            return res.status(404).json({
                success: false,
                message: 'Volunteer not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Volunteer updated successfully',
            data: volunteer
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating volunteer',
            error: error.message
        });
    }
});

// @route   DELETE /api/volunteers/:id
// @desc    Delete volunteer (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
    try {
        const volunteer = await Volunteer.findById(req.params.id);

        if (!volunteer) {
            return res.status(404).json({
                success: false,
                message: 'Volunteer not found'
            });
        }

        await Volunteer.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Volunteer deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting volunteer',
            error: error.message
        });
    }
});

module.exports = router;
