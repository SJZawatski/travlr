const express = require("express");
const router = express.Router();

// Controllers
const travelController = require("../controllers/travel");

/* GET home page */
router.get("/", (req, res) => {
  res.render("index", {
    title: "Travlr Getaways"
  });
});

/* GET travel page */
router.get("/travel", travelController.travel);

module.exports = router;
