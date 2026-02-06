const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// 1. Create New Event
router.post('/', async (req, res) => {
    try {
        const newEvent = new Event(req.body);
        const savedEvent = await newEvent.save();
        res.status(201).json(savedEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. Get the latest Active Event (For Home Page Timer)
router.get('/active', async (req, res) => {
    try {
        const event = await Event.findOne({ 
            isActive: true,
            endDate: { $gte: new Date() } // Jeta ekhono sesh hoyni
        }).populate('products').sort({ createdAt: -1 });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;