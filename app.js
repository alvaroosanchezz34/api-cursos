const express = require("express");
const mongoose = require("mongoose");

const app = express(); // 👈 AQUÍ se crea app

app.use(express.json());

// Conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/cursosDB")
    .then(() => console.log("MongoDB conectado 🍃"))
    .catch(err => console.log(err));

// Rutas
app.use("/users", require("./routes/users.routes.js"));
app.use("/courses", require("./routes/courses.routes"));
app.use("/lessons", require("./routes/lessons.routes"));

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("API funcionando 🚀");
});

// Arranque del servidor
app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});
