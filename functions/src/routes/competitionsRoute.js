const express = require("express");
const router = express.Router();

const compeCon = require("../controllers/competitionsController");

router.post("/", compeCon.create);

module.exports = router;
