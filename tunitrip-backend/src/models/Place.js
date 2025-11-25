const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: { type: String, default: "general" },

    // Coordinates: [longitude, latitude]
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] }
    },

    images: [{ type: String }], // list of URLs

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

// Geo index
placeSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Place", placeSchema);
