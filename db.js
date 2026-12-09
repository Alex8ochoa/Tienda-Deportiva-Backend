const mysql = require("mysql2");

const conexion = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "Root",

    database: "tienda_deportiva"

});

conexion.connect((error) => {

    if (error) {

        console.log("Error de conexión");
        console.log(error);

    } else {

        console.log("✅ Conexión exitosa a MySQL");

    }

});

module.exports = conexion;