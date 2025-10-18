const express = require("express");
const router = express.Router();
const Accidente = require("../models/Accidente");

// Obtener todos los accidentes
router.get("/", async (req, res) => {
  try {
    const accidentes = await Accidente.find();
    res.json(accidentes);
  } catch(err) {
    res.status(500).json({ error: "Error al obtener accidentes" });
  }
});

// Crear un accidente
router.post("/", async (req, res) => {
  try {
    const { anio, region, provincia, ciudad, lat, lng, detalle } = req.body;
    const accidente = new Accidente({ anio, region, provincia, ciudad, lat, lng, detalle });
    await accidente.save();
    res.status(201).json(accidente);
  } catch(err) {
    res.status(500).json({ error: "Error al registrar accidente" });
  }
});

module.exports = router;
