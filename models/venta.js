const mongoose = require("mongoose");

const productoVentaSchema = mongoose.Schema({
  producto_servicio_id: { type: String, required: true },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
});

const ventaSchema = mongoose.Schema({
  _id: { type: String, required: true },
  cliente_id: { type: String, required: true },
  fecha: { type: String, required: true },
  total: { type: Number, required: true },
  productos_servicios: [productoVentaSchema],
});

module.exports = mongoose.model("ventas", ventaSchema);
