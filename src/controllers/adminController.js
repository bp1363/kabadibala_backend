
const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    if (admin.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        adminId: admin._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const Pickup = require("../models/Pickup");

const getAllPickups = async (req, res) => {
  try {
    const pickups = await Pickup.find()
    .populate("userId", "name email phone");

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

const updatePickupStatus = async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
  
      const pickup = await Pickup.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      );
  
      if (!pickup) {
        return res.status(404).json({
          success: false,
          message: "Pickup not found",
        });
      }
  
      res.status(200).json({
        success: true,
        pickup,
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
  loginAdmin,
  getAllPickups,
  updatePickupStatus,
};