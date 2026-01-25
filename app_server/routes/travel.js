const express = require("express");
const router = express.Router();

/* GET travel page */
router.get("/", (req, res) => {
  res.render("travel", {
    title: "Travel"
  });
});

module.exports = router;
