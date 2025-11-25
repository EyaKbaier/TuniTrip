const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");

const { 
  addFavorite, 
  removeFavorite, 
  getFavorites 
} = require("../controllers/favoriteController");

// ADD
router.post("/:id", auth, addFavorite);

// REMOVE
router.delete("/:id", auth, removeFavorite);

// GET ALL
router.get("/", auth, getFavorites);

module.exports = router;
