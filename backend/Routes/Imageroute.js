// const express = require("express");
// const {
//   Imagectrl,
//   Listfood,
//   getfood,
//   removefood,
//   updatefood,
// } = require("../Controller/Imagectrl");
// const adminMiddleware = require("../middleware/admin");
// const authMiddleware = require("../middleware/auth");
// const upload = require("../middleware/Upload");

// const imageRouter = express.Router();

// imageRouter.get("/", Listfood);
// imageRouter.get("/:id", getfood);
// imageRouter.post("/", authMiddleware, adminMiddleware, upload.array("image", 4), Imagectrl);
// imageRouter.patch("/:id", authMiddleware, adminMiddleware, upload.array("image", 4), updatefood);
// imageRouter.delete("/:id", authMiddleware, adminMiddleware, removefood);

// module.exports = imageRouter;

const express = require("express");

const {
  Imagectrl,
  Listfood,
  getfood,
  removefood,
  updatefood,
} = require("../Controller/Imagectrl");

const adminMiddleware = require("../middleware/admin");

const authMiddleware = require("../middleware/auth");

const upload = require("../middleware/Upload");

const imageRouter = express.Router();

imageRouter.get("/", Listfood);
imageRouter.get("/:id", getfood);

imageRouter.post(
  "/",
  authMiddleware,
  adminMiddleware,
  upload.array("image", 1),
  Imagectrl,
);

imageRouter.patch(
  "/:id",
  authMiddleware,
  adminMiddleware,
  upload.array("image", 1),
  updatefood,
);

imageRouter.delete("/:id", authMiddleware, adminMiddleware, removefood);

module.exports = imageRouter;
