const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  getAllPickups,
  updatePickupStatus,
} = require("../controllers/adminController");

router.post("/login", loginAdmin);
router.get("/pickups", getAllPickups);
router.put(
    "/pickups/:id/status",
    updatePickupStatus
  );


module.exports = router;