const Libro = require("../models/libro");

const obtenerLibros = async (req, res) => {
  try {
    const libros = await Libro.find();

    res.json(libros);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener los libros" });
  }
};

const crearLibro = async (req, res) => {
  const { titulo, autor, editorial, año, descripcion, numero_paginas } =
    req.body || {};

  if (
    !titulo ||
    !autor ||
    !editorial ||
    !año ||
    !descripcion ||
    !numero_paginas
  ) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  try {
    const nuevoLibro = new Libro({
      titulo,
      autor,
      editorial,
      año,
      descripcion,
      numero_paginas,
    });

    const libroGuardado = await nuevoLibro.save();

    res.status(201).json(libroGuardado);
  } catch (err) {
    res.status(500).json({ error: "Error al crear el libro" });
  }
};

const obtenerLibroPorId = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: "ID del libro es obligatorio" });
  }

  try {
    const libro = await Libro.findById(id);

    if (!libro) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }

    res.json(libro);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener el libro" });
  }
};

const actualizarLibro = async (req, res) => {
  const { id } = req.params;
  const { titulo, autor, editorial, año, descripcion, numero_paginas } =
    req.body || {};

  if (!id) {
    return res.status(400).json({ error: "ID del libro es obligatorio" });
  }

  try {
    const libroActualizado = await Libro.findByIdAndUpdate(
      id,
      { titulo, autor, editorial, año, descripcion, numero_paginas },
      { returnDocument: "after" },
    );

    if (!libroActualizado) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }

    res.json(libroActualizado);
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar el libro" });
  }
};

const eliminarLibro = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: "ID del libro es obligatorio" });
  }

  try {
    const libroEliminado = await Libro.findByIdAndDelete(id);

    if (!libroEliminado) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }

    res.json({ message: "Libro eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar el libro" });
  }
};

module.exports = {
  obtenerLibros,
  crearLibro,
  obtenerLibroPorId,
  actualizarLibro,
  eliminarLibro,
};
