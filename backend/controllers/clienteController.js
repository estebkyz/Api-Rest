const Cliente = require("../models/cliente");

const createCliente = async (req, res) => {
  try {
    const cliente = new Cliente(req.body);
    const data = await cliente.save();
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getClientes = async (req, res) => {
  try {
    const data = await Cliente.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getClienteById = async (req, res) => {
  try {
    const data = await Cliente.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Cliente no encontrado" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCliente = async (req, res) => {
  try {
    const { nombre, apellido, correo, telefono, ventas } = req.body;
    const data = await Cliente.updateOne(
      { _id: req.params.id },
      { $set: { nombre, apellido, correo, telefono, ventas } }
    );
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCliente = async (req, res) => {
  try {
    const data = await Cliente.deleteOne({ _id: req.params.id });
    res.json({ message: "Cliente eliminado", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCliente,
  getClientes,
  getClienteById,
  updateCliente,
  deleteCliente
};
