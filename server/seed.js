const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

// Import models
const User = require('./models/User');
const Emergency = require('./models/Emergency');
const Donation = require('./models/Donation');
const Volunteer = require('./models/Volunteer');

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding...');

        // Check if admin already exists
        let adminUser = await User.findOne({ email: 'admin@dms.com' });

        if (adminUser) {
            console.log('Admin user already exists!');
        } else {
            // Create admin user
            adminUser = await User.create({
                name: 'Admin',
                email: 'admin@dms.com',
                password: 'admin123',
                role: 'admin',
                phone: '1234567890',
                address: 'Disaster Management HQ'
            });
            console.log('Admin user created successfully!');
            console.log('Email: admin@dms.com');
            console.log('Password: admin123');
        }

        // Create test users for delete testing
        const testUsers = [
            { name: 'John Doe', email: 'john@test.com', password: 'test123', phone: '9876543210', address: 'Mumbai' },
            { name: 'Jane Smith', email: 'jane@test.com', password: 'test123', phone: '9876543211', address: 'Delhi' },
            { name: 'Rahul Kumar', email: 'rahul@test.com', password: 'test123', phone: '9876543212', address: 'Bangalore' }
        ];

        for (const userData of testUsers) {
            const existingUser = await User.findOne({ email: userData.email });
            if (!existingUser) {
                await User.create(userData);
                console.log(`Test user created: ${userData.email}`);
            }
        }

        // Create sample donations
        const regularUser = await User.findOne({ email: 'john@test.com' });
        if (regularUser) {
            const existingDonations = await Donation.countDocuments({ userId: regularUser._id });
            if (existingDonations === 0) {
                await Donation.create([
                    {
                        userId: regularUser._id,
                        donorName: 'John Doe',
                        email: 'john@test.com',
                        amount: 5000,
                        donationType: 'money',
                        message: 'Happy to help!',
                        status: 'confirmed'
                    },
                    {
                        userId: regularUser._id,
                        donorName: 'John Doe',
                        email: 'john@test.com',
                        amount: 10000,
                        donationType: 'food',
                        message: 'For the flood victims',
                        status: 'pending'
                    }
                ]);
                console.log('Sample donations created!');
            }
        }

        // Create sample volunteers
        const janeUser = await User.findOne({ email: 'jane@test.com' });
        if (janeUser) {
            const existingVolunteer = await Volunteer.findOne({ userId: janeUser._id });
            if (!existingVolunteer) {
                await Volunteer.create({
                    userId: janeUser._id,
                    name: 'Jane Smith',
                    email: 'jane@test.com',
                    phone: '9876543211',
                    age: 28,
                    address: 'Delhi',
                    skills: ['medical', 'driving', 'cooking'],
                    availability: 'weekends',
                    experience: '2 years of volunteer work',
                    status: 'approved'
                });
                console.log('Sample volunteer created!');
            }
        }

        // Create some sample emergency news
        const existingEmergencies = await Emergency.countDocuments();

        if (existingEmergencies === 0) {
            await Emergency.create([
                {
                    title: 'Flood Warning - Eastern Region',
                    description: 'Heavy rainfall expected in the eastern region. Residents are advised to move to higher ground and stay prepared for evacuation.',
                    type: 'warning',
                    severity: 'high',
                    location: 'Eastern Region',
                    isActive: true
                },
                {
                    title: 'Relief Camp Opened at Central Stadium',
                    description: 'A relief camp has been set up at Central Stadium with capacity for 500 people. Food, water, and medical facilities are available.',
                    type: 'news',
                    severity: 'medium',
                    location: 'Central Stadium',
                    isActive: true
                },
                {
                    title: 'Emergency Helpline Activated',
                    description: 'For any emergency assistance, please call our 24/7 helpline: 1800-DMS-HELP. Our volunteers are ready to assist you.',
                    type: 'alert',
                    severity: 'low',
                    location: 'Nationwide',
                    contactNumber: '1800-367-4357',
                    isActive: true
                },
                {
                    title: 'SOS - Need Help in Andheri',
                    description: 'Family stranded due to waterlogging. Need immediate assistance.',
                    type: 'sos',
                    severity: 'critical',
                    location: 'Andheri West, Mumbai',
                    contactNumber: '9876543210',
                    isActive: true
                }
            ]);
            console.log('Sample emergency alerts created!');
        }

        console.log('\n=================================');
        console.log('Database seeding completed!');
        console.log('=================================');
        console.log('\nTest accounts created:');
        console.log('- Admin: admin@dms.com / admin123');
        console.log('- User: john@test.com / test123');
        console.log('- User: jane@test.com / test123');
        console.log('- User: rahul@test.com / test123');
        console.log('\nYou can now delete test users (john, jane, rahul) from the admin dashboard!');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
