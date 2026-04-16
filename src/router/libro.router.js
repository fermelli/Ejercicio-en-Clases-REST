const express = require("express");
const router = express.Router();
const LibroController = require("../controllers/libro.controller");

router.get("/", LibroController.obtenerLibros);
router.post("/", LibroController.crearLibro);
router.get("/:id", LibroController.obtenerLibroPorId);
router.put("/:id", LibroController.actualizarLibro);
router.delete("/:id", LibroController.eliminarLibro);

module.exports = router;
