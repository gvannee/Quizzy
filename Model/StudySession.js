const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const CardAttemptSchema = new Schema({
    // ID of the specific card *within* the StudySet
    cardId: {
        type: Schema.Types.ObjectId,
        required: true
    },
    // The core metric for the SRS and user behavior analysis
    answeredCorrectly: {
        type: Boolean,
        required: true
    },
    timeToAnswerSeconds: {
        type: Number,
        required: true,
        min: 0 // Cannot be negative
    },
    // The key field for the Spaced Repetition System (SRS)
    nextReviewDate: {
        type: Date,
        required: true
    },
    // Stores the user's rating (e.g., 0=Hard, 1=Good, 2=Easy) for SRS calculation
    userDifficultyRating: {
        type: Number,
        min: 0,
        max: 2
    }
}, { _id: false }); // No need for a top-level ID for each attempt

const StudySessionSchema = new mongoose.Schema({
    // Reference to the User who studied
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // Reference to the Set that was studied
    studySetId: {
        type: Schema.Types.ObjectId,
        ref: 'StudySet',
        required: true
    },
    sessionType: {
        type: String,
        enum: ['flashcards', 'quiz', 'learn'],
        required: true
    },
    startTime: {
        type: Date,
        default: Date.now
    },
    endTime: {
        type: Date
    },
    // Embed the attempts for a fast single-document read of the session results
    cardAttempts: [CardAttemptSchema],

    // Summary metrics (good for quick dashboard queries)
    totalCards: Number,
    correctCount: Number,
    incorrectCount: Number
}, { timestamps: true });

module.exports = mongoose.model('StudySession', StudySessionSchema);