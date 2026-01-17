const waterService = require("../services/water.service");

// Water Now
exports.waterNow = async (req, res) => {
  try {
    const { plantId } = req.body;
    if (!plantId) return res.status(400).json({ error: "PlantId required" });

    const { plant, event } = await waterService.waterPlant(plantId);

    const goal = waterService.getDailyWaterGoal(plant);
    let message = "";

    if (plant.dailyWaterConsumed < goal) message = `Watering added. Remaining: ${goal - plant.dailyWaterConsumed}ml`;
    else if (plant.dailyWaterConsumed === goal) message = "Watering completed for today!";
    else message = `Extra water added. Over by: ${plant.dailyWaterConsumed - goal}ml`;

    res.json({ message, plant, event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Water status for chart
exports.waterStatus = async (req, res) => {
  try {
    const { plantId } = req.params;
    const status = await waterService.getWaterStatus(plantId);
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Watering history
exports.wateringHistory = async (req, res) => {
  try {
    const { plantId } = req.params;
    const history = await waterService.getWateringHistory(plantId);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
