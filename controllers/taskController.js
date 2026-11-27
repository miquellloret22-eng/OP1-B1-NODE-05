// importem el model
const Task = require("../models/Task");

// crear una nova tasca
exports.createTask = (req, res) => {
    // crear el producte amb les dades del cos de la peticio
    const task = new Task(req.body);

    task
        .save() // guarda la tasca a la base de dades
        .then(savedTask => {
            res.status(201).json(savedTask); // retorna la tasca creada
        })
        .catch(err => {
            res.status(400).json({error: "No s'ha pogut guardar el producte", details: err.message});
        });
};

// obtenir tots els productes
exports.getTasks = (req, res) => {
    Task.find()
        .then(tasks => {
            res.status(200).json(tasks);
        })
    .catch(err => {
        res.status(500).json({error: "Error obtenint les tasques", details: err.message});
    });
};

// obtenir una tasca per ID
exports.getTask = (req, res) => {
    Task.findById(req.params.id)
        .then(task => {
            if (!task) {
                return res.status(404).json({message: "Tasca no trobada"});
            }
            res.status(200).json(task);
        })
        .catch(err => {
            res.status(500).json({
                error: "Error obtenint la tasca",
                details: err.message
            });
        });
};

// actualitzar una tasca
exports.updateTask = (req, res) => {
    Task.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true})
        .then(updatedTask => {
            if (!updatedTask) {
                return res.status(404).json({message: "Tasca no trobada"});
            }
            res.status(200).json(updatedTask) // retorna la tasca actualitzada
        })
        .catch(err => {
            res.status(400).json({error: "Error actualitzant el producte", details: err.message});
        });
};

// eliminar una tasca
exports.deleteTask = (req, res) => {
    Task.findByIdAndDelete(req.params.id) // eliminar el producte
        .then(deletedTask => {
            if (!deletedTask) {
                return res.status(404).json({message: "Tasca no trobada"});
            }
            res.status(200).json({message: "Tasca eliminada amb exit", task: deletedTask});
        })
        .catch(err => {
            res.status(500).json({err: "Error eliminant la tasca", details: err.message});
        });
};