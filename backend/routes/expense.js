const express = require('express');
const Expense = require('../models/expense');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Authentication Middleware
const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader ?
            authHeader.split(' ')[1] :
            null;

        if (!token) {
            return res.status(401).json({
                message: 'Login required'
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.userId = decoded.id;
        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token'
        });
    }
};

// ADD EXPENSE
router.post('/', protect, async(req, res) => {
    try {
        const expense = await Expense.create({
            ...req.body,
            user: req.userId
        });

        res.status(201).json(expense);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET ALL EXPENSES
router.get('/', protect, async(req, res) => {
    try {
        const expenses = await Expense.find({
            user: req.userId
        }).sort({ date: -1 });

        res.json(expenses);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// UPDATE EXPENSE
router.put('/:id', protect, async(req, res) => {
    try {
        const expense = await Expense.findOneAndUpdate({
                _id: req.params.id,
                user: req.userId
            },
            req.body, { new: true, runValidators: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: 'Expense not found'
            });
        }

        res.json(expense);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE EXPENSE
router.delete('/:id', protect, async(req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!expense) {
            return res.status(404).json({
                message: 'Expense not found'
            });
        }

        res.json({
            message: 'Expense deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;