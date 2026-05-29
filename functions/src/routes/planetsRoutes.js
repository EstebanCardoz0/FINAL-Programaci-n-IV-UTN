const express = require("express");
const router = express.Router();

const planeCon = require("../controllers/planetsController");

router.get("/", planeCon.getAll);
router.post("/", planeCon.create);
router.get("/:id", planeCon.getById);

module.exports = router;
