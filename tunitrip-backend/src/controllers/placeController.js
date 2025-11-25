const Place = require("../models/Place");

// CREATE
async function createPlace(req, res) {
  try {
    const { name, description, category, coordinates } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const place = await Place.create({
      name,
      description,
      category,
      location: { type: "Point", coordinates: coordinates || [0, 0] },
      createdBy: req.user.id,
      images: []
    });

    res.status(201).json(place);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
}

// GET ALL (SEARCH + FILTERS + SORT)
async function getAllPlaces(req, res) {
  try {
    // Search
    const search = req.query.search || "";

    // Filter by category
    const category = req.query.category || "";

    // Sorting
    const sortOption = req.query.sort || "latest";
    let sortQuery = {};

    if (sortOption === "latest") {
      sortQuery = { createdAt: -1 };
    } else if (sortOption === "oldest") {
      sortQuery = { createdAt: 1 };
    } else if (sortOption === "views") {
      sortQuery = { views: -1 };
    }

    // Building the query
    const query = {
      $and: [
        {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } }
          ]
        }
      ]
    };

    if (category) {
      query.$and.push({ category });
    }

    const places = await Place.find(query).sort(sortQuery);

    res.json(places);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// GET ONE
async function getPlace(req, res) {
  try {
    const place = await Place.findById(req.params.id);

    if (!place) return res.status(404).json({ message: "Place not found" });

    place.views += 1;
    await place.save();

    res.json(place);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// UPDATE
async function updatePlace(req, res) {
  try {
    const updates = req.body;

    const place = await Place.findByIdAndUpdate(req.params.id, updates, {
      new: true
    });

    if (!place) return res.status(404).json({ message: "Place not found" });

    res.json(place);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// DELETE
async function deletePlace(req, res) {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);

    if (!place) return res.status(404).json({ message: "Place not found" });

    res.json({ message: "Place deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// RECOMMENDATIONS
async function getRecommendations(req, res) {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }

    let recommendations = await Place.find({
      _id: { $ne: place._id }, // Ne retoure pas le m place
      category: place.category
    })
      .sort({ views: -1 })
      .limit(5);

    if (recommendations.length < 3) {
      const popular = await Place.find({ _id: { $ne: place._id } })
        .sort({ views: -1 })
        .limit(5);

      recommendations = recommendations.concat(popular);
    }

    res.json(recommendations);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  createPlace,
  getAllPlaces,
  getPlace,
  updatePlace,
  deletePlace,
  getRecommendations
};
