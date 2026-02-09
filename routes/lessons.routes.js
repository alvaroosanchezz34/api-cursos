const express = require("express");
const Lesson = require("../models/Lesson");

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
    try {
        const lesson = await Lesson.create(req.body);
        res.status(201).json(lesson);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// READ ALL (con populate)
router.get("/", async (req, res) => {
    const lessons = await Lesson.find().populate("course");
    res.json(lessons);
});

// READ ONE
router.get("/:id", async (req, res) => {
    try {
        const lesson = await Lesson.findById(req.params.id).populate("course");
        if (!lesson) {
            return res.status(404).json({ error: "Lección no encontrada" });
        }
        res.json(lesson);
    } catch {
        res.status(400).json({ error: "ID no válido" });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const lesson = await Lesson.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!lesson) {
            return res.status(404).json({ error: "Lección no encontrada" });
        }

        res.json(lesson);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const lesson = await Lesson.findByIdAndDelete(req.params.id);
        if (!lesson) {
            return res.status(404).json({ error: "Lección no encontrada" });
        }
        res.json({ message: "Lección eliminada" });
    } catch {
        res.status(400).json({ error: "ID no válido" });
    }
});

module.exports = router;
