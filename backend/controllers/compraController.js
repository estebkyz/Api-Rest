const Compra = require("../models/compra");

const createCompra = async (req, res) => {
  try {
    const compra = new Compra(req.body);
    const data = await compra.save();
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getCompras = async (req, res) => {
  try {
    const data = await Compra.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCompraById = async (req, res) => {
  try {
    const data = await Compra.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Compra no encontrada" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCompra = async (req, res) => {
  try {
    const { fecha, total, productos_servicios, proveedor_id } = req.body;
    const data = await Compra.updateOne(
      { _id: req.params.id },
      { $set: { fecha, total, productos_servicios, proveedor_id } }
    );
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCompra = async (req, res) => {
  try {
    const data = await Compra.deleteOne({ _id: req.params.id });
    res.json({ message: "Compra eliminada", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCompra,
  getCompras,
  getCompraById,
  updateCompra,
  deleteCompra
};
