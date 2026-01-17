const express = require("express");
const router = express.Router();
const plantController = require("../controllers/plant.controller");

// Add new plant
router.post("/add", plantController.addPlant);

// Get all plants
router.get("/", plantController.getPlants);

module.exports = router;
