const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "El título del curso es obligatorio"],
        minlength: [5, "El título debe tener al menos 5 caracteres"]
    },
    category: {
        type: String,
        enum: {
            values: ["programacion", "diseño", "marketing"],
            message: "La categoría debe ser programacion, diseño o marketing"
        },
        required: [true, "La categoría es obligatoria"]
    },
    price: {
        type: Number,
        min: [0, "El precio no puede ser negativo"],
        default: 0
    },
    published: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Course", courseSchema);
