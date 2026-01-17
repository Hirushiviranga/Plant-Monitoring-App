const mongoose = require("mongoose");

const sunlightEventSchema = new mongoose.Schema({
  plantId: {
    type: String,
    required: true,
  },
  hoursAdded: {
    type: Number,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("SunlightEvent", sunlightEventSchema);
