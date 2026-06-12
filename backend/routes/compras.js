const express = require("express");
const Compra = require("../models/compra");
const router = express.Router();


router.post("/compras", (req, res) => {
  const compra = new Compra(req.body);
  compra
    .save()
    .then((data) => res.status(201).json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


router.get("/compras", (req, res) => {
  Compra.find()
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});


router.get("/compras/:id", (req, res) => {
  const { id } = req.params;
  Compra.findById(id)
    .then((data) => {
      if (!data) return res.status(404).json({ message: "Compra no encontrada" });
      res.json(data);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
});


router.put("/compras/:id", (req, res) => {
  const { id } = req.params;
  const { proveedor_id, fecha, total, productos_servicios } = req.body;
  Compra.updateOne(
    { _id: id },
    { $set: { proveedor_id, fecha, total, productos_servicios } }
  )
    .then((data) => res.json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


router.delete("/compras/:id", (req, res) => {
  const { id } = req.params;
  Compra.deleteOne({ _id: id })
    .then((data) => res.json({ message: "Compra eliminada", data }))
    .catch((error) => res.status(500).json({ message: error.message }));
});


module.exports = router;
