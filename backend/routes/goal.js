const express = require('express');
const jwt = require('jsonwebtoken');
const Goal = require('../models/goal');

const router = express.Router();

function protect(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader ? authHeader.split(' ')[1] : null;

    if (!token) {
        return res.status(401).json({ message: 'Please login first' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
}

// Get all goals
router.get('/', protect, async(req, res) => {
    try {
        const goals = await Goal.find({ user: req.userId })
            .sort({ createdAt: -1 });

        res.json(goals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add a goal
router.post('/', protect, async(req, res) => {
    try {
        const { name, targetAmount, savedAmount, deadline } = req.body;

        if (!name || !targetAmount || Number(targetAmount) <= 0) {
            return res.status(400).json({
                message: 'Enter valid goal details'
            });
        }

        const goal = await Goal.create({
            user: req.userId,
            name,
            targetAmount: Number(targetAmount),
            savedAmount: Number(savedAmount) || 0,
            deadline: deadline || null
        });

        res.status(201).json(goal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update saved amount
router.put('/:id', protect, async(req, res) => {
    try {
        const savedAmount = Number(req.body.savedAmount);

        if (!Number.isFinite(savedAmount) || savedAmount < 0) {
            return res.status(400).json({
                message: 'Enter a valid saved amount'
            });
        }

        const goal = await Goal.findOneAndUpdate({ _id: req.params.id, user: req.userId }, { savedAmount }, { new: true, runValidators: true });

        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }

        res.json(goal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a goal
router.delete('/:id', protect, async(req, res) => {
    try {
        const goal = await Goal.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }

        res.json({ message: 'Goal deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;