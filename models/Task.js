const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "El titol de la tasca es obligatori"],
        trim: true
    },
    description: {
        type: String,
        default: null,
        trim: true
    },
    cost: {
        type: Number,
        required: [true, "El cost estimat es obligatori"],
        min: [0, "El cost no pot ser negatiu"]
    },
    hours_estimated: {
        type: Number,
        required: [true, "Les hores estimades son obligatories"],
        min: [0, "No pot ser un temps negatiu"]
    },
    hours_real: {
        type: Number,
        min: [0, "No pot ser un temps negatiu"],
        default: null
    },
    image: {
        type: String,
        default: null
    },
    completed: {
        type: Boolean,
        default: false
    },
    finished_at: {
        type: Date,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.mongoose.model("Task", ProductSchema);