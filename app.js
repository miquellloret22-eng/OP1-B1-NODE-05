const express = require("express");
const cors = require("cors");

const app = express(); // inicialitzar Express

// middlelware per gestionar CORS
app.use(cors());

// middleware per analitzar JSON i formularis URL-encoded
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// ruta inicial de prova
app.get("/", (req, res) => {
    res.json({message: "Gestor de tasques en funcionament"});
});

// importar rutes
const taskRoutes = require("./routes/taskRoutes");
app.use("/api/task", taskRoutes);

module.exports = app;