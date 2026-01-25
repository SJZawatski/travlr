const fs = require("fs");
const path = require("path");

const travel = (req, res) => {
  // Read trips.json
  const tripsPath = path.join(__dirname, "../../data/trips.json");
  const tripsData = fs.readFileSync(tripsPath, "utf8");
  const trips = JSON.parse(tripsData);

  // Render travel view with JSON data
  res.render("travel", {
    title: "Travel",
    trips: trips
  });
};

module.exports = {
  travel
};
