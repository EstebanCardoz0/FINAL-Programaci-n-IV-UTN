const express = require("express");
const router = express.Router();

const coloCon = require("../controllers/coloniesController");

router.get("/", coloCon.getAll);
router.post("/", coloCon.create);
router.post("/:id/expedition/:planetId",coloCon.runExpedition);
router.get("/:id", coloCon.getById);

module.exports = router;
