const Ride = require("../models/Ride");

const createRide = async (req, res) => {
  try {
    const { pickup, destination } = req.body;

    const ride = await Ride.create({
      rider: req.user.id,
      pickup,
      destination
    });

    res.json(ride);

  } catch (error) {
    res.status(500).json({ message: "Error creating ride" });
  }
};

const getRides = async (req, res) => {
  try {
    const rides = await Ride.find().populate("rider driver");
    res.json(rides);

  } catch (error) {
    res.status(500).json({ message: "Error fetching rides" });
  }
};

const acceptRide = async (req, res) => {
  try {

    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    ride.driver = req.user.id;
    ride.status = "accepted";

    await ride.save();

    res.json(ride);

  } catch (error) {
    res.status(500).json({ message: "Error accepting ride" });
  }
};

module.exports = {
  createRide,
  getRides,
  acceptRide
};