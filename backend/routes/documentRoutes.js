const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const {
  uploadDocument,
  getDocuments,
  deleteDocument,
  updateDocument,
} = require("../controllers/documentController");

const { protect } = require("../middleware/authMiddleware");

const storage = multer.diskStorage({
  destination: "./uploads",

  filename(req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage
});

router.get("/", protect, getDocuments);

router.post(
  "/upload",
  protect,
  upload.single("file"),
  uploadDocument
);

router.delete("/:id", protect, deleteDocument);
router.put("/:id", protect, updateDocument);
module.exports = router;