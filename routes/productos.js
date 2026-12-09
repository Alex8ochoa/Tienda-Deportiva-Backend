const express = require("express");

const router = express.Router();

const conexion = require("../db");


// CONSULTAR PRODUCTOS
router.get("/", (req, res) => {

    conexion.query(

        "SELECT * FROM producto",

        (error, resultados) => {

            if (error) {

                res.status(500).json(error);

            } else {

                res.json(resultados);

            }

        }

    );

});


// INSERTAR PRODUCTO
router.post("/", (req, res) => {

    const {
        nombre,
        descripcion,
        precio,
        stock,
        id_categoria
    } = req.body;

    const sql = `
        INSERT INTO producto
        (
            nombre,
            descripcion,
            precio,
            stock,
            id_categoria
        )
        VALUES (?,?,?,?,?)
    `;

    conexion.query(
        sql,
        [
            nombre,
            descripcion,
            precio,
            stock,
            id_categoria
        ],
        (error, resultado) => {

            if (error) {

                res.status(500).json(error);

            } else {

                res.json({
                    mensaje: "Producto agregado correctamente"
                });

            }

        }
    );

});

module.exports = router;

router.put("/:id", (req, res) => {

    const id = req.params.id;

    const {
        nombre,
        descripcion,
        precio,
        stock,
        id_categoria
    } = req.body;

    const sql = `

        UPDATE producto

        SET

        nombre=?,
        descripcion=?,
        precio=?,
        stock=?,
        id_categoria=?

        WHERE id_producto=?

    `;

    conexion.query(

        sql,

        [
            nombre,
            descripcion,
            precio,
            stock,
            id_categoria,
            id
        ],

        (error, resultado) => {

            if(error){

                res.status(500).json(error);

            }else{

                res.json({

                    mensaje:
                    "Producto actualizado correctamente"

                });

            }

        }

    );

});
router.delete("/:id", (req, res) => {

    const id = req.params.id;

    const sql = `
    
        DELETE FROM producto
    
        WHERE id_producto = ?
    
    `;

    conexion.query(

        sql,

        [id],

        (error, resultado) => {

            if(error){

                res.status(500).json(error);

            }else{

                res.json({

                    mensaje:
                    "Producto eliminado correctamente"

                });

            }

        }

    );

});