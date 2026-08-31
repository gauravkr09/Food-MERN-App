// const fs = require("fs/promises");
// const path = require("path");
// const ImageModel = require("../model/Imagemodel");

// const uploadDirectory = path.resolve(__dirname, "../uploads");

// const imagePathsFromFiles = (files = []) => {
//   return files.map((file) => "/static/" + file.filename);
// };

// const deleteStoredImages = async (images = []) => {
//   await Promise.all(
//     images.map(async (image) => {
//       if (!image || !image.startsWith("/static/")) return;
//       const filename = path.basename(image);
//       try {
//         await fs.unlink(path.join(uploadDirectory, filename));
//       } catch (error) {
//         if (error.code !== "ENOENT") {
//           console.error("Unable to remove image:", error.message);
//         }
//       }
//     })
//   );
// };

// const validateFood = ({ name, price, description, category }) => {
//   if (!String(name || "").trim()) return "Product name is required";
//   if (!Number.isFinite(Number(price)) || Number(price) <= 0) return "Enter a valid price";
//   if (!String(description || "").trim()) return "Description is required";
//   if (!String(category || "").trim()) return "Category is required";
//   return "";
// };

// const createFood = async (req, res) => {
//   const validationError = validateFood(req.body);
//   if (validationError) {
//     await deleteStoredImages(imagePathsFromFiles(req.files));
//     return res.status(400).json({ success: false, message: validationError });
//   }
//   if (!req.files || req.files.length === 0) {
//     return res.status(400).json({ success: false, message: "Upload at least one product image" });
//   }

//   try {
//     const food = await ImageModel.create({
//       name: String(req.body.name).trim(),
//       price: Number(req.body.price),
//       description: String(req.body.description).trim(),
//       category: String(req.body.category).trim(),
//       images: imagePathsFromFiles(req.files),
//       available: req.body.available !== "false",
//     });
//     return res.status(201).json({
//       success: true,
//       message: "Food item added successfully",
//       data: food,
//     });
//   } catch (error) {
//     await deleteStoredImages(imagePathsFromFiles(req.files));
//     console.error("Create food error:", error.message);
//     return res.status(500).json({ success: false, message: "Unable to add food item" });
//   }
// };

// const listFood = async (req, res) => {
//   try {
//     const filter = {};
//     if (req.query.category && req.query.category !== "All") {
//       filter.category = req.query.category;
//     }
//     if (req.query.search) {
//       filter.name = { $regex: String(req.query.search), $options: "i" };
//     }
//     const food = await ImageModel.find(filter).sort({ createdAt: -1, _id: -1 });
//     return res.json({ success: true, data: food });
//   } catch (error) {
//     return res.status(500).json({ success: false, message: "Unable to load food items" });
//   }
// };

// const getFood = async (req, res) => {
//   try {
//     const food = await ImageModel.findById(req.params.id);
//     if (!food) {
//       return res.status(404).json({ success: false, message: "Food item not found" });
//     }
//     return res.json({ success: true, data: food });
//   } catch (error) {
//     return res.status(400).json({ success: false, message: "Invalid food item id" });
//   }
// };

// const updateFood = async (req, res) => {
//   const validationError = validateFood(req.body);
//   if (validationError) {
//     await deleteStoredImages(imagePathsFromFiles(req.files));
//     return res.status(400).json({ success: false, message: validationError });
//   }

//   try {
//     const food = await ImageModel.findById(req.params.id);
//     if (!food) {
//       await deleteStoredImages(imagePathsFromFiles(req.files));
//       return res.status(404).json({ success: false, message: "Food item not found" });
//     }

//     const previousImages = food.images || [];
//     food.name = String(req.body.name).trim();
//     food.price = Number(req.body.price);
//     food.description = String(req.body.description).trim();
//     food.category = String(req.body.category).trim();
//     food.available = req.body.available !== "false";
//     if (req.files && req.files.length) {
//       food.images = imagePathsFromFiles(req.files);
//     }
//     await food.save();
//     if (req.files && req.files.length) {
//       await deleteStoredImages(previousImages);
//     }

//     return res.json({ success: true, message: "Food item updated", data: food });
//   } catch (error) {
//     await deleteStoredImages(imagePathsFromFiles(req.files));
//     console.error("Update food error:", error.message);
//     return res.status(500).json({ success: false, message: "Unable to update food item" });
//   }
// };

// const removeFood = async (req, res) => {
//   try {
//     const food = await ImageModel.findByIdAndDelete(req.params.id);
//     if (!food) {
//       return res.status(404).json({ success: false, message: "Food item not found" });
//     }
//     await deleteStoredImages(food.images);
//     return res.json({ success: true, message: "Food item removed" });
//   } catch (error) {
//     return res.status(400).json({ success: false, message: "Unable to remove food item" });
//   }
// };

// module.exports = {
//   Imagectrl: createFood,
//   Listfood: listFood,
//   getfood: getFood,
//   removefood: removeFood,
//   updatefood: updateFood,
// };

const fs = require("fs/promises");
const path = require("path");

const ImageModel = require("../model/Imagemodel");

const uploadDirectory = path.resolve(__dirname, "../uploads");

const imagePathsFromFiles = (files = []) => {
  return files
    .filter((file) => file.filename)
    .map((file) => `/static/${file.filename}`);
};

const isVercelBlobUrl = (image) => {
  try {
    const hostname = new URL(image).hostname;

    return (
      hostname === "blob.vercel-storage.com" ||
      hostname.endsWith(".blob.vercel-storage.com")
    );
  } catch {
    return false;
  }
};

const deleteStoredImages = async (images = []) => {
  await Promise.all(
    images.map(async (image) => {
      if (isVercelBlobUrl(image)) {
        try {
          const { del } = await import("@vercel/blob");
          await del(image);
        } catch (error) {
          console.error("Unable to remove Blob image:", error.message);
        }

        return;
      }

      if (!image || !image.startsWith("/static/")) {
        return;
      }

      const filename = path.basename(image);

      try {
        await fs.unlink(path.join(uploadDirectory, filename));
      } catch (error) {
        if (error.code !== "ENOENT") {
          console.error("Unable to remove image:", error.message);
        }
      }
    }),
  );
};

const storeImages = async (files = []) => {
  const storedImages = [];

  try {
    for (const file of files) {
      if (file.buffer) {
        const { put } = await import("@vercel/blob");

        const extension = path.extname(file.originalname).toLowerCase();

        const pathname =
          "foods/food_" +
          Date.now() +
          "_" +
          Math.round(Math.random() * 1e9) +
          extension;

        const blob = await put(pathname, file.buffer, {
          access: "public",
          addRandomSuffix: true,
          contentType: file.mimetype,
        });

        storedImages.push(blob.url);
      } else if (file.filename) {
        storedImages.push(`/static/${file.filename}`);
      }
    }

    return storedImages;
  } catch (error) {
    await deleteStoredImages(storedImages);
    throw error;
  }
};

const validateFood = ({ name, price, description, category }) => {
  if (!String(name || "").trim()) {
    return "Product name is required";
  }

  if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
    return "Enter a valid price";
  }

  if (!String(description || "").trim()) {
    return "Description is required";
  }

  if (!String(category || "").trim()) {
    return "Category is required";
  }

  return "";
};

const createFood = async (req, res) => {
  const files = req.files || [];
  const localImages = imagePathsFromFiles(files);

  const validationError = validateFood(req.body);

  if (validationError) {
    await deleteStoredImages(localImages);

    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  if (files.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Upload at least one product image",
    });
  }

  let storedImages = [];

  try {
    storedImages = await storeImages(files);

    const food = await ImageModel.create({
      name: String(req.body.name).trim(),
      price: Number(req.body.price),
      description: String(req.body.description).trim(),
      category: String(req.body.category).trim(),
      images: storedImages,
      available: req.body.available !== "false",
    });

    return res.status(201).json({
      success: true,
      message: "Food item added successfully",
      data: food,
    });
  } catch (error) {
    await deleteStoredImages(storedImages.length ? storedImages : localImages);

    console.error("Create food error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to add food item",
    });
  }
};

const listFood = async (req, res) => {
  try {
    const filter = {};

    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }

    if (req.query.search) {
      filter.name = {
        $regex: String(req.query.search),
        $options: "i",
      };
    }

    const food = await ImageModel.find(filter).sort({
      createdAt: -1,
      _id: -1,
    });

    return res.json({
      success: true,
      data: food,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to load food items",
    });
  }
};

const getFood = async (req, res) => {
  try {
    const food = await ImageModel.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    return res.json({
      success: true,
      data: food,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid food item id",
    });
  }
};

const updateFood = async (req, res) => {
  const files = req.files || [];
  const localImages = imagePathsFromFiles(files);

  const validationError = validateFood(req.body);

  if (validationError) {
    await deleteStoredImages(localImages);

    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  let storedImages = [];

  try {
    const food = await ImageModel.findById(req.params.id);

    if (!food) {
      await deleteStoredImages(localImages);

      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    const previousImages = food.images || [];

    food.name = String(req.body.name).trim();
    food.price = Number(req.body.price);
    food.description = String(req.body.description).trim();
    food.category = String(req.body.category).trim();
    food.available = req.body.available !== "false";

    if (files.length) {
      storedImages = await storeImages(files);
      food.images = storedImages;
    }

    await food.save();

    if (files.length) {
      await deleteStoredImages(previousImages);
    }

    return res.json({
      success: true,
      message: "Food item updated",
      data: food,
    });
  } catch (error) {
    await deleteStoredImages(storedImages.length ? storedImages : localImages);

    console.error("Update food error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update food item",
    });
  }
};

const removeFood = async (req, res) => {
  try {
    const food = await ImageModel.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    await deleteStoredImages(food.images);

    return res.json({
      success: true,
      message: "Food item removed",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Unable to remove food item",
    });
  }
};

module.exports = {
  Imagectrl: createFood,
  Listfood: listFood,
  getfood: getFood,
  removefood: removeFood,
  updatefood: updateFood,
};
