const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { getSharedDocuments } = require("../controllers/sharedController");

router.get("/", protect, getSharedDocuments);

module.exports = router;