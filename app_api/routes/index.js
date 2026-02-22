const express = require("express");
const router = express.Router();

const ctrlAuth = require("../controllers/authentication");
const auth = require("../middleware/auth");
const ctrlTrips = require("../controllers/trips");

// Public
router.get("/trips", ctrlTrips.tripsList);
router.get("/trips/:tripCode", ctrlTrips.tripsReadOne);
router.post("/register", ctrlAuth.register);
router.post("/login", ctrlAuth.login);

// Protected (admin CRUD)
router.post("/trips", auth, ctrlTrips.tripsAddTrip);
router.put("/trips/:tripCode", auth, ctrlTrips.tripsUpdateTrip);
router.delete("/trips/:tripCode", auth, ctrlTrips.tripsDeleteTrip);

module.exports = router;