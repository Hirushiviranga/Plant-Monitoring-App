const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const plantSchema = new mongoose.Schema({
  plantId: { type: String, default: () => uuidv4(), unique: true },
  plantName: { type: String, required: true },
  species: { type: String, required: true },
  addedDate: { type: Date, default: Date.now },
  growthStage: { type: String, enum: ["seeding","vegetative","flowering","fruting"] },
  waterNeeded: { type: String, enum: ["high","medium","low"] },
  sunlightNeeded: { type: String, enum: ["high","medium","low"] },
  soilType: { type: String, enum: ["sandy","loamy","clay","peaty","silty"] },
  imageUrl: { type: String },

  // Health monitor
  health: { type: Number, default: 50 }, // percentage of health 0-100

  // Nutrition monitor
  nutrition: {
    nitrogen: { amount: { type: Number, default: 0 }, percentage: { type: Number, default: 0 } },
    phosphorus: { amount: { type: Number, default: 0 }, percentage: { type: Number, default: 0 } },
    potassium: { amount: { type: Number, default: 0 }, percentage: { type: Number, default: 0 } }
  }
});

module.exports = mongoose.model("Plant", plantSchema);
