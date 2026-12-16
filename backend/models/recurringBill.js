const mongoose = require('mongoose');

const recurringBillSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0.01
    },
    frequency: {
        type: String,
        enum: ['Monthly', 'Weekly', 'Yearly'],
        default: 'Monthly'
    }
}, { timestamps: true });

module.exports = mongoose.model('RecurringBill', recurringBillSchema);