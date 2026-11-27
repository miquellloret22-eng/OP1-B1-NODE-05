// carregar variavles d'entorn
require("dotenv").config({quiet: true});

// importar llivreries necesaries
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 3000;

// conectar amb MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connecció a MongoDB establerta");

        // iniciar el servidor
        app.listen(PORT, () => {
            console.log(`Servidor en funcionament a http://localhost:${PORT}`);
        });
    })
    .catch(err => console.log("Error connectant a MongoDB: ", err.message));