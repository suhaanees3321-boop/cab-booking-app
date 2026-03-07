const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
  const Ride = require("../models/Ride");
const rideController = require("../controllers/rideController");

router.post("/", auth, async (req, res) => {
    try {
  
      const { pickup, destination } = req.body;
  
      const ride = await Ride.create({
        rider: req.user.id,
        pickup,
        destination
      });
  
      res.json(ride);
  
    } catch (error) {
      res.status(500).json({ message: "Error creating ride", error });
    }
  });

router.get("/", auth, async(req,res)=>{
    const rides = await Ride.find();
    res.json(rides);
});

router.put("/:id/accept", auth, async (req, res) => {
    try {
  
      const ride = await Ride.findById(req.params.id);
  
      if (!ride) {
        return res.status(404).json({ message: "Ride not found" });
      }
  
      ride.status = "accepted";
      await ride.save();
  
      res.json(ride);
  
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  });

  router.put("/:id/complete", auth, async (req, res) => {
    try {
  
      const ride = await Ride.findById(req.params.id);
  
      if (!ride) {
        return res.status(404).json({ message: "Ride not found" });
      }
  
      ride.status = "completed";
      await ride.save();
  
      res.json(ride);
  
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  });
module.exports = router;