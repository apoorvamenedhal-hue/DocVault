const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getVersions,
  restoreVersion,
} = require("../controllers/versionController");

router.get("/:id", protect, getVersions);

router.post("/:id/restore", protect, restoreVersion);

module.exports = router;