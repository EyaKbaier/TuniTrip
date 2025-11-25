const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const upload = require("../middlewares/upload");
const Place = require("../models/Place");

const {
  createPlace,
  getAllPlaces,
  getPlace,
  updatePlace,
  deletePlace,
  getRecommendations
} = require("../controllers/placeController");

// PUBLIC ROUTES
router.get("/", getAllPlaces);
router.get("/:id", getPlace);

// PROTECTED ROUTES
router.post("/", auth, createPlace);
router.put("/:id", auth, updatePlace);
router.delete("/:id", auth, deletePlace);

// RECOMMENDATIONS ROUTES
router.get("/:id/recommendations", getRecommendations);

// IMAGE UPLOAD ROUTE
router.post("/:id/image", auth, upload.single("image"), async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }

    const imageUrl =
      req.file?.path ||
      req.file?.secure_url ||
      req.file?.url;

    if (!imageUrl) {
      return res.status(500).json({ message: "Upload failed" });
    }

    place.images.push(imageUrl);
    await place.save();

    res.json({
      message: "Image uploaded successfully",
      image: imageUrl,
      place: place
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
});

module.exports = router;
