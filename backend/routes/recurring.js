const express = require('express');
const jwt = require('jsonwebtoken');
const RecurringBill = require('../models/recurringBill');

const router = express.Router();

// Authentication middleware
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

// Get all recurring bills
router.get('/', protect, async(req, res) => {
    try {
        const bills = await RecurringBill.find({
            user: req.userId
        }).sort({ createdAt: -1 });

        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add recurring bill
router.post('/', protect, async(req, res) => {
    try {
        const { name, amount, frequency } = req.body;

        if (!name || !amount || Number(amount) <= 0) {
            return res.status(400).json({
                message: 'Enter valid bill details'
            });
        }

        const bill = await RecurringBill.create({
            user: req.userId,
            name,
            amount: Number(amount),
            frequency
        });

        res.status(201).json(bill);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete recurring bill
router.delete('/:id', protect, async(req, res) => {
    try {
        const bill = await RecurringBill.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!bill) {
            return res.status(404).json({
                message: 'Bill not found'
            });
        }

        res.json({ message: 'Bill deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;