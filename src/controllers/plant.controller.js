const plantService = require("../services/plant.service");

exports.addPlant = async (req, res) => {
  try {
    const {
      plantName,
      species,
      growthStage,
      waterNeeded,
      sunlightNeeded,
      soilType,
      imageUrl,
    } = req.body;

    // Validate required fields
    if (!plantName || !species || !growthStage || !waterNeeded || !sunlightNeeded || !soilType) {
      return res.status(400).json({ error: "All required fields must be filled" });
    }

    const plant = await plantService.addPlant({
      plantName,
      species,
      growthStage,
      waterNeeded,
      sunlightNeeded,
      soilType,
      imageUrl,
    });

    res.status(201).json({
      message: "Plant added successfully",
      plant,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPlants = async (req, res) => {
  try {
    const plants = await plantService.getPlants();
    res.status(200).json(plants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
