const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    status: {
        type: String,
        enum: ["TODO", "IN-PROGRESS", "COMPLETED"],
        default: "TODO"
    },
    priority: {
        type: String,
        enum: ["HIGH", "MEDIUM", "NORMAL"],
        default: "NORMAL"
    },
    dueDate: { type: Date },
    assets: [{ type: String }],
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema);
