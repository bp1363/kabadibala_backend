const Pickup = require("../models/Pickup");

const createPickup = async (req, res) => {
    try {
      const {
        items,
        address,
        pickupDate,
        pickupTime,
      } = req.body;
  
      const pickup = await Pickup.create({
        userId: req.user.userId,
        items,
        address,
        pickupDate,
        pickupTime,
      });
  
      res.status(201).json({
        success: true,
        message: "Pickup booked successfully",
        pickup,
      });
    } catch (error) {
      console.error(error);
  
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

const getMyPickups = async (req, res) => {
    try {
      const pickups = await Pickup.find({
        userId: req.user.userId,
      }).sort({ createdAt: -1 });
  
      res.status(200).json({
        success: true,
        pickups,
      });
    } catch (error) {
      console.error(error);
  
      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };

module.exports = {
  createPickup,
  getMyPickups,
};