const Subscriber = require('../models/Subscriber');

// @desc    Signup for newsletter
// @route   POST /api/newsletter/signup
// @access  Public
exports.signup = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Please provide an email address'
            });
        }

        // Check if subscriber already exists
        const existingSubscriber = await Subscriber.findOne({ email });

        if (existingSubscriber) {
            return res.status(400).json({
                success: false,
                message: 'This email is already subscribed'
            });
        }

        // Create new subscriber
        const subscriber = await Subscriber.create({ email });

        res.status(201).json({
            success: true,
            message: 'Successfully subscribed to the newsletter',
            data: subscriber
        });

    } catch (error) {
        console.error(`Newsletter Signup Error: ${error.message}`);
        
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({
                success: false,
                message: messages[0]
            });
        }

        // Handle unique constraint error (though we check before creating, it's good practice)
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'This email is already subscribed'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server Error. Please try again later.'
        });
    }
};
