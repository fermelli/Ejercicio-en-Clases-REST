require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const PORT = process.env.PORT || 3000;
const libroRouter = require("./router/libro.router");

async function main() {
  await mongoose.connect(process.env.MONGO_URI);

  const app = express();

  app.use(express.json());
  app.use(cors());

  app.use("/libros", libroRouter);

  app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
  });

  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
  });
}

main().catch((err) => {
  console.error("Error al iniciar la aplicación:", err);

  process.exit(1);
});
