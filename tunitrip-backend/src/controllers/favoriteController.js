const User = require("../models/User");
const Place = require("../models/Place");

// ADD TO FAVORITES
async function addFavorite(req, res) {
  try {
    const userId = req.user.id;
    const placeId = req.params.id;

    // Check place exists
    const place = await Place.findById(placeId);
    if (!place) return res.status(404).json({ message: "Place not found" });

    const user = await User.findById(userId);

    // Check if already added
    if (user.favorites.includes(placeId)) {
      return res.status(400).json({ message: "Already in favorites" });
    }

    user.favorites.push(placeId);
    await user.save();

    res.json({ message: "Added to favorites", favorites: user.favorites });
  } 
  catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// REMOVE
async function removeFavorite(req, res) {
  try {
    const userId = req.user.id;
    const placeId = req.params.id;

    const user = await User.findById(userId);

    user.favorites = user.favorites.filter(f => f.toString() !== placeId);
    await user.save();

    res.json({ message: "Removed from favorites" });
  } 
  catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// GET FAVORITES LIST
async function getFavorites(req, res) {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate("favorites");

    res.json(user.favorites);
  } 
  catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { addFavorite, removeFavorite, getFavorites };
