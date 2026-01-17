const express = require("express");
const router = express.Router();
const nutritionController = require("../controllers/nutrition.controller");

// Add fertilizer
router.post("/add", nutritionController.addFertilizer);

// Get nutrition status (donut chart)
router.get("/status/:plantId", nutritionController.nutritionStatus);

// Get nutrition history
router.get("/history/:plantId", nutritionController.nutritionHistory);

module.exports = router;
