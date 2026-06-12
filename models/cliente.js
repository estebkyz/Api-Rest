const mongoose = require("mongoose");

const productoVendidoSchema = mongoose.Schema({
  producto_servicio_id: { type: String, required: true },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
});

const ventaEmbebidaSchema = mongoose.Schema({
  venta_id: { type: String, required: true },
  fecha: { type: String, required: true },
  total: { type: Number, required: true },
  productos_servicios: [productoVendidoSchema],
});

const clienteSchema = mongoose.Schema({
  _id: { type: String, required: true },
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  correo: { type: String, required: true },
  telefono: { type: String, required: true },
  ventas: [ventaEmbebidaSchema],
});

module.exports = mongoose.model("clientes", clienteSchema);
