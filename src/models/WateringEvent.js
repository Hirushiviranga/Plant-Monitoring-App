const mongoose = require("mongoose");

const wateringEventSchema = new mongoose.Schema({
  plantId: {
    type: String,
    required: true,
  },
  amount: {
    type: Number, // in ml
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("WateringEvent", wateringEventSchema);
