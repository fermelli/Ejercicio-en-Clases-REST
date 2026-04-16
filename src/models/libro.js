const mongoose = require("mongoose");

const libroSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: { type: String, required: true },
  editorial: { type: String, required: true },
  año: { type: Number, required: true },
  descripcion: { type: String, required: true },
  numero_paginas: { type: Number, required: true },
});

const Libro = mongoose.model("Libro", libroSchema);

module.exports = Libro;
