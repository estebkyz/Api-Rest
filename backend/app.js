const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const proveedoresRoute = require("./routes/proveedores");
const clientesRoute = require("./routes/clientes");
const productosServiciosRoute = require("./routes/productosServicios");
const comprasRoute = require("./routes/compras");
const ventasRoute = require("./routes/ventas");


connectDB();

const app = express();
const port = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use("/api", proveedoresRoute);
app.use("/api", clientesRoute);
app.use("/api", productosServiciosRoute);
app.use("/api", comprasRoute);
app.use("/api", ventasRoute);


app.get("/", (req, res) => {
  res.json({
    message: "API REST - POS)",
    version: "1.0.0"
  });
});

app.listen(port, () => console.log(`Servidor corriendo en el puerto ${port}`));