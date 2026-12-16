const express = require('express');
const Expense = require('../models/expense');
const jwt = require('jsonwebtoken');

const router = express.Router();

const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader ? authHeader.split(' ')[1] : null;

        if (!token) {
            return res.status(401).json({ message: 'Login required' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();

    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

router.get('/summary', protect, async(req, res) => {
    try {
        const expenses = await Expense.find({ user: req.userId });

        const totalIncome = expenses
            .filter(item => item.type === 'income')
            .reduce((sum, item) => sum + item.amount, 0);

        const totalExpenses = expenses
            .filter(item => item.type === 'expense')
            .reduce((sum, item) => sum + item.amount, 0);

        res.json({
            totalIncome,
            totalExpenses,
            balance: totalIncome - totalExpenses,
            savings: totalIncome - totalExpenses,
            transactionCount: expenses.length
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;