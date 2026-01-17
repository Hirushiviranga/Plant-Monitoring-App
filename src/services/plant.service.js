const Plant = require("../models/Plant");

exports.addPlant = async (data) => {
  const plant = await Plant.create(data);
  return plant;
};

exports.getPlants = async () => {
  return await Plant.find().sort({ addedDate: -1 });
};
