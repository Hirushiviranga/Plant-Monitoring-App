const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const plantRoutes = require("./routes/plant.routes");
const waterRoutes = require("./routes/water.routes");
const sunlightRoutes = require("./routes/sunlight.routes");
const nutritionRoutes = require("./routes/nutrition.routes")
const app = express();

// This parses JSON in request body
app.use(express.json());

//  Enable cross-origin requests
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/plant", plantRoutes);
app.use("/api/water", waterRoutes);
app.use("/api/sunlight", sunlightRoutes);
app.use("/api/nutrition", nutritionRoutes);

module.exports = app;

