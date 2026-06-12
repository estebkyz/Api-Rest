const Proveedor = require("../models/proveedor");

const createProveedor = async (req, res) => {
  try {
    const proveedor = new Proveedor(req.body);
    const data = await proveedor.save();
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getProveedores = async (req, res) => {
  try {
    const data = await Proveedor.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProveedorById = async (req, res) => {
  try {
    const data = await Proveedor.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Proveedor no encontrado" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProveedor = async (req, res) => {
  try {
    const { nombre, apellido, correo, telefono, direccion, compras } = req.body;
    const data = await Proveedor.updateOne(
      { _id: req.params.id },
      { $set: { nombre, apellido, correo, telefono, direccion, compras } }
    );
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteProveedor = async (req, res) => {
  try {
    const data = await Proveedor.deleteOne({ _id: req.params.id });
    res.json({ message: "Proveedor eliminado", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProveedor,
  getProveedores,
  getProveedorById,
  updateProveedor,
  deleteProveedor
};
