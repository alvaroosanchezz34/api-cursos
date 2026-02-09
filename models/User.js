const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "El nombre es obligatorio"],
        minlength: [3, "El nombre debe tener al menos 3 caracteres"]
    },
    age: {
        type: Number,
        min: [16, "Edad mínima 16"]
    },
    active: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model("User", userSchema);
