// const fs = require("fs");
// const path = require("path");
// const multer = require("multer");

// const uploadDirectory = path.resolve(__dirname, "../uploads");
// fs.mkdirSync(uploadDirectory, { recursive: true });

// const storage = multer.diskStorage({
//   destination: (req, file, callback) => callback(null, uploadDirectory),
//   filename: (req, file, callback) => {
//     const safeExtension = path.extname(file.originalname).toLowerCase();
//     const uniqueName = "food_" + Date.now() + "_" + Math.round(Math.random() * 1e9);
//     callback(null, uniqueName + safeExtension);
//   },
// });

// const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

// const upload = multer({
//   storage,
//   limits: { fileSize: 5 * 1024 * 1024, files: 4 },
//   fileFilter: (req, file, callback) => {
//     if (!imageTypes.has(file.mimetype)) {
//       return callback(new Error("Only JPG, PNG, WEBP, and GIF images are allowed"));
//     }
//     callback(null, true);
//   },
// });

// module.exports = upload;

const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadDirectory = path.resolve(__dirname, "../uploads");

const useBlobStorage = Boolean(
  process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN,
);

let storage;

if (useBlobStorage) {
  storage = multer.memoryStorage();
} else {
  fs.mkdirSync(uploadDirectory, {
    recursive: true,
  });

  storage = multer.diskStorage({
    destination: (req, file, callback) => {
      callback(null, uploadDirectory);
    },

    filename: (req, file, callback) => {
      const safeExtension = path.extname(file.originalname).toLowerCase();

      const uniqueName =
        "food_" + Date.now() + "_" + Math.round(Math.random() * 1e9);

      callback(null, uniqueName + safeExtension);
    },
  });
}

const imageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const upload = multer({
  storage,

  limits: {
    fileSize: 4 * 1024 * 1024,
    files: 1,
  },

  fileFilter: (req, file, callback) => {
    if (!imageTypes.has(file.mimetype)) {
      return callback(
        new Error("Only JPG, PNG, WEBP, and GIF images are allowed"),
      );
    }

    callback(null, true);
  },
});

module.exports = upload;
