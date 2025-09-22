const { getRank } = require("../controllers/sbkjarmulController");

const express = require("express");
const router = express.Router();

router.route("/rank/:address").get(getRank);

module.exports = router;
