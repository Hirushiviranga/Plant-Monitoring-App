const express = require("express");
const router = express.Router();
const sunlightController = require("../controllers/sunlight.controller");

// Add sunlight hours
router.post("/add", sunlightController.addSunlight);

// Get sunlight status (donut chart)
router.get("/status/:plantId", sunlightController.sunlightStatus);

// Get sunlight history
router.get("/history/:plantId", sunlightController.sunlightHistory);

module.exports = router;
