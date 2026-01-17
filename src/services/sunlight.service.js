const Plant = require("../models/Plant");
const SunlightEvent = require("../models/SunlightEvent");

// Map sunlightNeeded to hours/day
const sunlightGoalMap = {
  high: 8,
  medium: 6,
  low: 4
};

// Add sunlight hours
exports.addSunlight = async (plantId, hours) => {
  const plant = await Plant.findOne({ plantId });
  if (!plant) throw new Error("Plant not found");

  const today = new Date();
  if (!plant.lastSunlightDate || plant.lastSunlightDate.toDateString() !== today.toDateString()) {
    plant.dailySunlightHours = 0;
  }

  plant.dailySunlightHours += hours;
  plant.lastSunlightDate = today;

  await plant.save();

  const event = await SunlightEvent.create({
    plantId,
    hoursAdded: hours,
  });

  return { plant, event };
};

// Get sunlight status (donut chart)
exports.getSunlightStatus = async (plantId) => {
  const plant = await Plant.findOne({ plantId });
  if (!plant) throw new Error("Plant not found");

  const goal = sunlightGoalMap[plant.sunlightNeeded] || 0;
  const consumed = plant.dailySunlightHours;

  return {
    consumed,
    remaining: Math.max(0, goal - consumed),
    goal,
  };
};

// Get sunlight history
exports.getSunlightHistory = async (plantId) => {
  return await SunlightEvent.find({ plantId }).sort({ timestamp: -1 });
};
