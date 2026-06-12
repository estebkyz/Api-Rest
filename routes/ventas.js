const express = require("express");
const Venta = require("../models/venta");
const router = express.Router();


// Crear una venta
router.post("/ventas", (req, res) => {
  const venta = new Venta(req.body);
  venta
    .save()
    .then((data) => res.status(201).json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


// Obtener todas las ventas
router.get("/ventas", (req, res) => {
  Venta.find()
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});


// Obtener una venta por ID
router.get("/ventas/:id", (req, res) => {
  const { id } = req.params;
  Venta.findById(id)
    .then((data) => {
      if (!data) return res.status(404).json({ message: "Venta no encontrada" });
      res.json(data);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
});


// Actualizar una venta
router.put("/ventas/:id", (req, res) => {
  const { id } = req.params;
  const { cliente_id, fecha, total, productos_servicios } = req.body;
  Venta.updateOne(
    { _id: id },
    { $set: { cliente_id, fecha, total, productos_servicios } }
  )
    .then((data) => res.json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


// Eliminar una venta
router.delete("/ventas/:id", (req, res) => {
  const { id } = req.params;
  Venta.deleteOne({ _id: id })
    .then((data) => res.json({ message: "Venta eliminada", data }))
    .catch((error) => res.status(500).json({ message: error.message }));
});


module.exports = router;
