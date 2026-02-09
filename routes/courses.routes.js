const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
    try {
        const course = await Course.create(req.body);
        res.status(201).json(course);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// READ ALL
router.get("/", async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
});

// READ ONE
router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ error: "Curso no encontrado" });
        }
        res.json(course);
    } catch {
        res.status(400).json({ error: "ID no válido" });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!course) {
            return res.status(404).json({ error: "Curso no encontrado" });
        }

        res.json(course);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) {
            return res.status(404).json({ error: "Curso no encontrado" });
        }
        res.json({ message: "Curso eliminado" });
    } catch {
        res.status(400).json({ error: "ID no válido" });
    }
});

module.exports = router;
