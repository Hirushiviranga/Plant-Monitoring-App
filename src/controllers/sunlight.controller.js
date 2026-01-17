const sunlightService = require("../services/sunlight.service");

// Add sunlight hours
exports.addSunlight = async (req, res) => {
  try {
    const { plantId, hours } = req.body;
    if (!plantId || !hours) return res.status(400).json({ error: "PlantId and hours are required" });

    const { plant, event } = await sunlightService.addSunlight(plantId, hours);

    const goal = sunlightService.getSunlightStatus(plantId).goal;
    let message = "";

    if (plant.dailySunlightHours < goal) message = `Sunlight added. Remaining: ${goal - plant.dailySunlightHours} hours`;
    else if (plant.dailySunlightHours === goal) message = "Sunlight requirement completed for today!";
    else message = `Extra sunlight added. Over by: ${plant.dailySunlightHours - goal} hours`;

    res.json({ message, plant, event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get sunlight status
exports.sunlightStatus = async (req, res) => {
  try {
    const { plantId } = req.params;
    const status = await sunlightService.getSunlightStatus(plantId);
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get sunlight history
exports.sunlightHistory = async (req, res) => {
  try {
    const { plantId } = req.params;
    const history = await sunlightService.getSunlightHistory(plantId);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
