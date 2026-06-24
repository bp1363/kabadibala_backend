const Address = require("../models/Address");

const addAddress = async (req, res) => {
  try {
    const { addressLine1, addressLine2, city, pincode } = req.body;

    console.log(req.user);

    const address = await Address.create({
      userId: req.user.userId,
      addressLine1,
      addressLine2,
      city,
      pincode,
    });

    res.status(201).json({
      success: true,
      address,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyAddresses = async (req, res) => {
    try {
      const addresses = await Address.find({
        userId: req.user.userId,
      });
  
      res.status(200).json({
        success: true,
        addresses,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

  const updateAddress = async (req, res) => {
    try {
      const address = await Address.findOneAndUpdate(
        {
          _id: req.params.id,
          userId: req.user.userId,
        },
        req.body,
        { new: true }
      );
  
      if (!address) {
        return res.status(404).json({
          success: false,
          message: "Address not found",
        });
      }
  
      res.status(200).json({
        success: true,
        address,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
  const deleteAddress = async (req, res) => {
    try {
      const address = await Address.findOneAndDelete({
        _id: req.params.id,
        userId: req.user.userId,
      });
  
      if (!address) {
        return res.status(404).json({
          success: false,
          message: "Address not found",
        });
      }
  
      res.status(200).json({
        success: true,
        message: "Address deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

  const setDefaultAddress = async (req, res) => {
    try {
      await Address.updateMany(
        { userId: req.user.userId },
        { isDefault: false }
      );
  
      const address = await Address.findOneAndUpdate(
        {
          _id: req.params.id,
          userId: req.user.userId,
        },
        {
          isDefault: true,
        },
        {
          new: true,
        }
      );
  
      res.status(200).json({
        success: true,
        address,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
module.exports = {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
};
