const nutritionService = require("../services/nutrition.service");

// Add fertilizer
exports.addFertilizer = async (req, res) => {
  try {
    const { plantId, nutrient } = req.body;
    if (!plantId || !nutrient) return res.status(400).json({ error: "PlantId and nutrient required" });

    const { plant, event } = await nutritionService.addFertilizer(plantId, nutrient);
    const alerts = await nutritionService.getFertilizerAlert(plantId);

    res.json({
      message: `${nutrient} added: ${event.amountAdded}g, ${event.percentageAdded}%, Health +1%`,
      plant,
      event,
      alerts
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get nutrition status for donut chart
exports.nutritionStatus = async (req, res) => {
  try {
    const { plantId } = req.params;
    const status = await nutritionService.getNutritionStatus(plantId);
    res.json(status);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get nutrition history
exports.nutritionHistory = async (req, res) => {
  try {
    const { plantId } = req.params;
    const history = await nutritionService.getNutritionHistory(plantId);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
