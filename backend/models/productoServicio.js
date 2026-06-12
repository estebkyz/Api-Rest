const mongoose = require("mongoose");

const productoServicioSchema = mongoose.Schema({
  _id: { type: String, required: true },
  nombre: { type: String, required: true },
  descripcion: { type: String, required: true },
  precio: { type: Number, required: true },
  tipo: {
    type: String,
    required: true,
    enum: ["Producto", "Servicio"],
  },
});

module.exports = mongoose.model("productos_servicios", productoServicioSchema);
