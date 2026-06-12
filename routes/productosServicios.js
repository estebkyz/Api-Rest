const express = require("express");
const ProductoServicio = require("../models/productoServicio");
const router = express.Router();


// Crear un producto o servicio
router.post("/productos-servicios", (req, res) => {
  const item = new ProductoServicio(req.body);
  item
    .save()
    .then((data) => res.status(201).json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


// Obtener todos los productos y servicios
router.get("/productos-servicios", (req, res) => {
  ProductoServicio.find()
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});


// Obtener un producto o servicio por ID
router.get("/productos-servicios/:id", (req, res) => {
  const { id } = req.params;
  ProductoServicio.findById(id)
    .then((data) => {
      if (!data) return res.status(404).json({ message: "Producto/Servicio no encontrado" });
      res.json(data);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
});


// Actualizar un producto o servicio
router.put("/productos-servicios/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, precio, tipo } = req.body;
  ProductoServicio.updateOne(
    { _id: id },
    { $set: { nombre, descripcion, precio, tipo } }
  )
    .then((data) => res.json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


// Eliminar un producto o servicio
router.delete("/productos-servicios/:id", (req, res) => {
  const { id } = req.params;
  ProductoServicio.deleteOne({ _id: id })
    .then((data) => res.json({ message: "Producto/Servicio eliminado", data }))
    .catch((error) => res.status(500).json({ message: error.message }));
});


module.exports = router;
