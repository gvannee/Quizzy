const { Schema, model } = require("mongoose");

const cardSchema = new Schema({
    question: {
        type: String,
        required: true,
        trim: true
    },
    answer: {
        type: String,
        required: true,
        trim: true
    },
    imageUrl: {
        type: String,
        default: null
    }
});

const Card = model("Card", cardSchema);

module.exports = Card;
