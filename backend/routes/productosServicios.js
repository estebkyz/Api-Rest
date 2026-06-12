const express = require("express");
const ProductoServicio = require("../models/productoServicio");
const router = express.Router();


router.post("/productos-servicios", (req, res) => {
  const item = new ProductoServicio(req.body);
  item
    .save()
    .then((data) => res.status(201).json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


router.get("/productos-servicios", (req, res) => {
  ProductoServicio.find()
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});


router.get("/productos-servicios/:id", (req, res) => {
  const { id } = req.params;
  ProductoServicio.findById(id)
    .then((data) => {
      if (!data) return res.status(404).json({ message: "Producto/Servicio no encontrado" });
      res.json(data);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
});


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


router.delete("/productos-servicios/:id", (req, res) => {
  const { id } = req.params;
  ProductoServicio.deleteOne({ _id: id })
    .then((data) => res.json({ message: "Producto/Servicio eliminado", data }))
    .catch((error) => res.status(500).json({ message: error.message }));
});


module.exports = router;
