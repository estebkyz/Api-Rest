const ProductoServicio = require("../models/productoServicio");

const createProducto = async (req, res) => {
  try {
    const item = new ProductoServicio(req.body);
    const data = await item.save();
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getProductos = async (req, res) => {
  try {
    const data = await ProductoServicio.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductoById = async (req, res) => {
  try {
    const data = await ProductoServicio.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "No encontrado" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, tipo } = req.body;
    const data = await ProductoServicio.updateOne(
      { _id: req.params.id },
      { $set: { nombre, descripcion, precio, tipo } }
    );
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteProducto = async (req, res) => {
  try {
    const data = await ProductoServicio.deleteOne({ _id: req.params.id });
    res.json({ message: "Eliminado exitosamente", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProducto,
  getProductos,
  getProductoById,
  updateProducto,
  deleteProducto
};
