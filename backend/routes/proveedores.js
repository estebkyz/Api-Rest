const express = require("express");
const Proveedor = require("../models/proveedor");
const router = express.Router();


router.post("/proveedores", (req, res) => {
  const proveedor = new Proveedor(req.body);
  proveedor
    .save()
    .then((data) => res.status(201).json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


router.get("/proveedores", (req, res) => {
  Proveedor.find()
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});

router.get("/proveedores/:id", (req, res) => {
  const { id } = req.params;
  Proveedor.findById(id)
    .then((data) => {
      if (!data) return res.status(404).json({ message: "Proveedor no encontrado" });
      res.json(data);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
});

router.put("/proveedores/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, correo, telefono, direccion, compras } = req.body;
  Proveedor.updateOne(
    { _id: id },
    { $set: { nombre, apellido, correo, telefono, direccion, compras } }
  )
    .then((data) => res.json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


router.delete("/proveedores/:id", (req, res) => {
  const { id } = req.params;
  Proveedor.deleteOne({ _id: id })
    .then((data) => res.json({ message: "Proveedor eliminado", data }))
    .catch((error) => res.status(500).json({ message: error.message }));
});


module.exports = router;
