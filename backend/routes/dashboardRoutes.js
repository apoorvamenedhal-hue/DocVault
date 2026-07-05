const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const dashboardController = require("../controllers/dashboardController");

router.get("/", dashboardController.getDashboard);

module.exports = router;