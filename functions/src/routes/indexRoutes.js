const express = require("express");
const router = express.Router();

const coloRoutes = require("./coloniesRoutes");
const planeRoutes = require("./planetsRoutes");
const compeRoutes = require("./competitionsRoute");

router.use("/colonies", coloRoutes);
router.use("/planets", planeRoutes);
router.use("/competitions", compeRoutes);

module.exports = router;
