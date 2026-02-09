const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "El título de la lección es obligatorio"],
        minlength: [3, "El título debe tener al menos 3 caracteres"]
    },
    duration: {
        type: Number,
        min: [1, "La duración mínima es 1 minuto"],
        required: [true, "La duración es obligatoria"]
    },
    level: {
        type: String,
        enum: {
            values: ["basico", "intermedio", "avanzado"],
            message: "El nivel debe ser basico, intermedio o avanzado"
        },
        default: "basico"
    },
    available: {
        type: Boolean,
        default: true
    },
    releaseDate: {
        type: Date,
        required: [true, "La fecha de publicación es obligatoria"]
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: [true, "La lección debe pertenecer a un curso"]
    }
});

module.exports = mongoose.model("Lesson", lessonSchema);
