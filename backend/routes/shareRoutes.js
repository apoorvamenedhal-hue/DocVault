const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { shareDocument } = require("../controllers/shareController");

router.post("/", protect, shareDocument);

module.exports = router;