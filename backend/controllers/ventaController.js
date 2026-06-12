const Venta = require("../models/venta");

const createVenta = async (req, res) => {
  try {
    const venta = new Venta(req.body);
    const data = await venta.save();
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getVentas = async (req, res) => {
  try {
    const data = await Venta.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getVentaById = async (req, res) => {
  try {
    const data = await Venta.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Venta no encontrada" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateVenta = async (req, res) => {
  try {
    const { fecha, total, productos_servicios, cliente_id } = req.body;
    const data = await Venta.updateOne(
      { _id: req.params.id },
      { $set: { fecha, total, productos_servicios, cliente_id } }
    );
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteVenta = async (req, res) => {
  try {
    const data = await Venta.deleteOne({ _id: req.params.id });
    res.json({ message: "Venta eliminada", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createVenta,
  getVentas,
  getVentaById,
  updateVenta,
  deleteVenta
};
