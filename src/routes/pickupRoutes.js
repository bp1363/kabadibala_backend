const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { createPickup,getMyPickups } = require("../controllers/pickupController");


router.post("/book", authMiddleware, createPickup);
router.get("/my-pickups", authMiddleware,getMyPickups);

module.exports = router;
