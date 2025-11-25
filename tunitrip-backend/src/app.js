const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(express.json()); 

// auth
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// place
const placeRoutes = require("./routes/places");
app.use("/api/places", placeRoutes);

// favorites
const favoritesRoutes = require("./routes/favorites");
app.use("/api/favorites", favoritesRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB error", err));

app.get("/", (req, res) => {
  res.send("TuniTrip API running...");
});

module.exports = app;
