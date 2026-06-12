const mongoose = require("mongoose");

const productoCompradoSchema = mongoose.Schema({
  producto_servicio_id: { type: String, required: true },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
});

const compraEmbebidaSchema = mongoose.Schema({
  compra_id: { type: String, required: true },
  fecha: { type: String, required: true },
  total: { type: Number, required: true },
  productos_servicios: [productoCompradoSchema],
});

const proveedorSchema = mongoose.Schema({
  _id: { type: String, required: true },
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  correo: { type: String, required: true },
  telefono: { type: String, required: true },
  direccion: { type: String, required: true },
  compras: [compraEmbebidaSchema],
});

module.exports = mongoose.model("proveedores", proveedorSchema);
