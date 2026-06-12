const express = require("express");
const Cliente = require("../models/cliente");
const router = express.Router();


// Crear un cliente
router.post("/clientes", (req, res) => {
  const cliente = new Cliente(req.body);
  cliente
    .save()
    .then((data) => res.status(201).json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


// Obtener todos los clientes
router.get("/clientes", (req, res) => {
  Cliente.find()
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});


// Obtener un cliente por ID
router.get("/clientes/:id", (req, res) => {
  const { id } = req.params;
  Cliente.findById(id)
    .then((data) => {
      if (!data) return res.status(404).json({ message: "Cliente no encontrado" });
      res.json(data);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
});


// Actualizar un cliente
router.put("/clientes/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, correo, telefono, ventas } = req.body;
  Cliente.updateOne(
    { _id: id },
    { $set: { nombre, apellido, correo, telefono, ventas } }
  )
    .then((data) => res.json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});


// Eliminar un cliente
router.delete("/clientes/:id", (req, res) => {
  const { id } = req.params;
  Cliente.deleteOne({ _id: id })
    .then((data) => res.json({ message: "Cliente eliminado", data }))
    .catch((error) => res.status(500).json({ message: error.message }));
});


module.exports = router;
