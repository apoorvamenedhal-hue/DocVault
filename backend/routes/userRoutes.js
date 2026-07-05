const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getUsers,
  updateRole,
  deleteUser,
} = require("../controllers/userController");

router.get("/", getUsers);

router.put("/:id", protect, updateRole);

router.delete("/:id", protect, deleteUser);

module.exports = router;