const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    name: {
        type: String,
        required: [true, 'Please add your name'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    phone: {
        type: String,
        required: [true, 'Please add a phone number']
    },
    age: {
        type: Number,
        required: [true, 'Please add your age'],
        min: [18, 'Must be at least 18 years old']
    },
    address: {
        type: String,
        required: [true, 'Please add your address']
    },
    skills: {
        type: [String],
        enum: ['medical', 'rescue', 'logistics', 'counseling', 'driving', 'cooking', 'communication', 'other'],
        default: ['other']
    },
    availability: {
        type: String,
        enum: ['fulltime', 'parttime', 'weekends', 'oncall'],
        default: 'oncall'
    },
    experience: {
        type: String,
        maxlength: [500, 'Experience description cannot be more than 500 characters']
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'active', 'inactive'],
        default: 'pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Volunteer', volunteerSchema);
