const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  rider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  },

  pickup: {
    type: String,
    required: true
  },

  destination: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ["pending", "accepted", "completed"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Ride", rideSchema);