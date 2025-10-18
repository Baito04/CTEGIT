const mongoose = require("mongoose");

const AccidenteSchema = new mongoose.Schema({
  anio: { type: Number, required: true },
  region: { type: String, required: true },
  provincia: { type: String, required: true },
  ciudad: { type: String, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  detalle: { type: String, default: "" }, // NUEVO CAMPO
}, { timestamps: true });

module.exports = mongoose.model("Accidente", AccidenteSchema);
