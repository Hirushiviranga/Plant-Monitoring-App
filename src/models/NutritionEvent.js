const mongoose = require("mongoose");

const nutritionEventSchema = new mongoose.Schema({
  plantId: { type: String, required: true },
  nutrient: { type: String, required: true }, // e.g., phosphorus, nitrogen
  amountAdded: { type: Number, required: true }, // grams
  percentageAdded: { type: Number, required: true }, // % of daily requirement
  healthIncrease: { type: Number, default: 1 }, // health +1%
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("NutritionEvent", nutritionEventSchema);
