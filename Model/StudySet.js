const mongoose = require("mongoose");
const { Card } = require("./CardSchema");

const StudySetSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    topic: {
        type: String,
        required: true
    },
    // Reference to the User who created the set
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    isPublic: {
        type: Boolean,
        default: true
    },
    // Embed the cards directly in the set for faster reads of the set content
    cards: [CardSchema],
    
    // Optional: for calculating community popularity
    timesStudied: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

const StudySet = mongoose.model("StudySet", StudySetSchema);

module.exports = StudySet;
