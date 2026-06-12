const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const proveedoresRoute = require("./routes/proveedores");
const clientesRoute = require("./routes/clientes");
const productosServiciosRoute = require("./routes/productosServicios");
const comprasRoute = require("./routes/compras");
const ventasRoute = require("./routes/ventas");


// settings
const app = express();
const port = process.env.PORT || 3000;


// middlewares
app.use(express.json());
app.use("/api", proveedoresRoute);
app.use("/api", clientesRoute);
app.use("/api", productosServiciosRoute);
app.use("/api", comprasRoute);
app.use("/api", ventasRoute);


// ruta principal
app.get("/", (req, res) => {
  res.json({
    message: "API REST - Sistema POS",
    version: "1.0.0",
    endpoints: {
      proveedores: "/api/proveedores",
      clientes: "/api/clientes",
      productosServicios: "/api/productos-servicios",
      compras: "/api/compras",
      ventas: "/api/ventas",
    },
  });
});


// mongodb connection
mongoose
  .connect(process.env.MONGODB_URI, { family: 4 })
  .then(() => console.log("Conectado a MongoDB Atlas ✅"))
  .catch((error) => console.error("Error de conexión:", error));


// server listening
app.listen(port, () => console.log(`Servidor corriendo en el puerto ${port}`));