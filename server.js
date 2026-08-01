require("dotenv").config();

const express = require("express");
const cors = require("cors");

const conectarDB = require("./config/db");
const ticketRoutes = require("./src/models/routes/ticketRoutes");

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());

app.use("/api/tickets",
require("./routes/ticketRoutes"));

app.get("/", (req, res) => {
  res.send("Servidor Help Desk funcionando");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});