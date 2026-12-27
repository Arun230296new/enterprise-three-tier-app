const express = require("express");
const { getApiInfo } = require("../controllers/apiController");

const router = express.Router();

router.get("/", getApiInfo);

module.exports = router;
