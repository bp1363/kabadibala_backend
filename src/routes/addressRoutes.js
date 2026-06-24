const express = require("express");
const router = express.Router();

const {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress
} = require("../controllers/addressController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/add", authMiddleware, addAddress);

router.get(
  "/my-addresses",
  authMiddleware,
  getMyAddresses,
);
router.put(
    "/:id",
    authMiddleware,
    updateAddress,
  );

  router.delete(
    "/:id",
    authMiddleware,
    deleteAddress,
  );

  router.put(
    "/:id/default",
    authMiddleware,
    setDefaultAddress
  );

module.exports = router;