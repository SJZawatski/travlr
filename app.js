const express = require("express");
const path = require("path");
const hbs = require("hbs");

// ✅ MongoDB / Mongoose connection (API owns the DB now)
require("./app_api/models/db");

// App routers
const indexRouter = require("./app_server/routes/index");
const travelRouter = require("./app_server/routes/travel");
const apiRouter = require("./app_api/routes/index"); // ✅ REST API routes

const app = express();
const PORT = 3000;

// View engine setup
app.set("views", path.join(__dirname, "app_server", "views"));
app.set("view engine", "hbs");

// Register Handlebars partials
hbs.registerPartials(
  path.join(__dirname, "app_server", "views", "partials")
);

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", indexRouter);
app.use("/travel", travelRouter);
app.use("/api", apiRouter); // ✅ API BASE PATH

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
