const express = require("express");
const router = express.Router();
const waterController = require("../controllers/water.controller");

// Water Now button
router.post("/water", waterController.waterNow);

// Get water status (donut chart)
router.get("/status/:plantId", waterController.waterStatus);

// Get watering history (chart)
router.get("/history/:plantId", waterController.wateringHistory);

module.exports = router;
