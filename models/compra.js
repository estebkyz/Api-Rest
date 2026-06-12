const mongoose = require("mongoose");

const productoCompraSchema = mongoose.Schema({
  producto_servicio_id: { type: String, required: true },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
});

const compraSchema = mongoose.Schema({
  _id: { type: String, required: true },
  proveedor_id: { type: String, required: true },
  fecha: { type: String, required: true },
  total: { type: Number, required: true },
  productos_servicios: [productoCompraSchema],
});

module.exports = mongoose.model("compras", compraSchema);
