const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    task: {
        type: String,
        required: true
    },
    tid: {
        type: String,
        required: true
    },
    priority: {
        type: String,
        enum: ["High", "Moderate", "Low"],
        required: true
    },
    completed: {
        type: Boolean,
        default: false
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("task", taskSchema);