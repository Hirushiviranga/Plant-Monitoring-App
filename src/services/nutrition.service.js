const Plant = require("../models/Plant");
const NutritionEvent = require("../models/NutritionEvent");

// Default fertilizer values
const fertilizerValues = {
  nitrogen: { grams: 5, percentage: 10 },
  phosphorus: { grams: 5, percentage: 10 }
};

exports.addFertilizer = async (plantId, nutrient) => {
  const plant = await Plant.findOne({ plantId });
  if (!plant) throw new Error("Plant not found");

  if (!fertilizerValues[nutrient]) throw new Error("Invalid nutrient");

  const { grams, percentage } = fertilizerValues[nutrient];

  // Update plant nutrition
  plant.nutrition[nutrient].amount += grams;
  plant.nutrition[nutrient].percentage += percentage;
  if (plant.nutrition[nutrient].percentage > 100) plant.nutrition[nutrient].percentage = 100;

  // Improve health by 1% per fertilizer addition
  plant.health += 1;
  if (plant.health > 100) plant.health = 100;

  await plant.save();

  // Record the nutrition event
  const event = await NutritionEvent.create({
    plantId,
    nutrient,
    amountAdded: grams,
    percentageAdded: percentage,
    healthIncrease: 1
  });

  return { plant, event };
};

// Get nutrition status for donut chart
exports.getNutritionStatus = async (plantId) => {
  const plant = await Plant.findOne({ plantId });
  if (!plant) throw new Error("Plant not found");
  return {
    health: plant.health,
    nutrition: plant.nutrition
  };
};

// Get nutrition history
exports.getNutritionHistory = async (plantId) => {
  return await NutritionEvent.find({ plantId }).sort({ timestamp: -1 });
};

// Get fertilizer alert message
exports.getFertilizerAlert = async (plantId) => {
  const plant = await Plant.findOne({ plantId });
  if (!plant) throw new Error("Plant not found");

  const alerts = {};
  for (let nutrient in plant.nutrition) {
    const perc = plant.nutrition[nutrient].percentage;
    if (perc < 100) alerts[nutrient] = `Remaining ${100 - perc}%`;
    else if (perc === 100) alerts[nutrient] = "Completed";
    else alerts[nutrient] = `Exceeded by ${perc - 100}%`;
  }
  return alerts;
};
