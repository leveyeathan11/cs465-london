const express = require("express"); // express app
const router = express.Router(); // router logic

// import controllers to route
const tripsController = require("../controllers/trips");

router.route("/trips").get(tripsController.tripsList);

router.route("/trips/:tripCode").get(tripsController.tripsFindByCode);

module.exports = router;