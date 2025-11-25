const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "tunitrip",              
    allowed_formats: ["jpg", "png", "jpeg"],
    transformation: [{ width: 1200, crop: "limit" }]
  }
});

const upload = multer({ storage });

module.exports = upload;
