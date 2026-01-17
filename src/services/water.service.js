const Plant = require("../models/Plant");
const WateringEvent = require("../models/WateringEvent");

// Water the plant
exports.waterPlant = async (plantId, amount = 50) => {
  const plant = await Plant.findOne({ plantId });
  if (!plant) throw new Error("Plant not found");

  // Reset daily water if date changed
  const today = new Date();
  if (!plant.lastWateredDate || plant.lastWateredDate.toDateString() !== today.toDateString()) {
    plant.dailyWaterConsumed = 0;
  }

  plant.dailyWaterConsumed += amount;
  plant.lastWateredDate = today;

  await plant.save();

  // Save watering event
  const event = await WateringEvent.create({
    plantId,
    amount,
  });

  return { plant, event };
};

// Get water need in ml/day
exports.getDailyWaterGoal = (plant) => {
  switch (plant.waterNeeded) {
    case "high": return 2000;
    case "medium": return 1000;
    case "low": return 500;
    default: return 0;
  }
};

// Get water status (for donut chart)
exports.getWaterStatus = async (plantId) => {
  const plant = await Plant.findOne({ plantId });
  if (!plant) throw new Error("Plant not found");

  const goal = exports.getDailyWaterGoal(plant);
  const consumed = plant.dailyWaterConsumed;
  return {
    consumed,
    remaining: Math.max(0, goal - consumed),
    goal,
  };
};

// Get all watering events
exports.getWateringHistory = async (plantId) => {
  return await WateringEvent.find({ plantId }).sort({ timestamp: -1 });
};
