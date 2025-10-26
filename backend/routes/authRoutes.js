const express = require("express");
const { registerUser, loginUser, getUserProfile } = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/multerMiddleware");
const { uploadToCloudinary } = require("../utils/cloudinary");

const router = express.Router();

// Auth Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);

router.post("/upload-image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Upload to Cloudinary
    const uploadResult = await uploadToCloudinary(req.file);
    
    if (!uploadResult.success) {
      return res.status(500).json({ message: "Failed to upload image", error: uploadResult.error });
    }

    res.status(200).json({ 
      imageUrl: uploadResult.imageUrl,
      publicId: uploadResult.publicId 
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Failed to upload image", error: error.message });
  }
});

module.exports = router;