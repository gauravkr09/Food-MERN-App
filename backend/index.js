// require("dotenv").config();
// const path = require("path");
// const cors = require("cors");
// const express = require("express");
// const connectDB = require("./config/dbconnect");
// const foodRouter = require("./Routes/Imageroute");
// const userRouter = require("./Routes/Userrroute");
// const cartRouter = require("./Routes/cartroute");
// const orderRouter = require("./Routes/Orderroute");

// const app = express();
// const port = Number(process.env.PORT) || 9000;

// const allowedOrigins = [
//   process.env.CLIENT_URL || "http://localhost:5173",
//   process.env.ADMIN_URL || "http://localhost:3000",
// ]
//   .flatMap((origin) => String(origin).split(","))
//   .map((origin) => origin.trim().replace(/\/$/, ""))
//   .filter(Boolean);

// app.use(
//   cors({
//     credentials: true,
//     origin: (origin, callback) => {
//       if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
//         return callback(null, true);
//       }
//       return callback(new Error("Origin is not allowed by CORS"));
//     },
//   })
// );
// app.use(express.json({ limit: "1mb" }));
// app.use("/static", express.static(path.resolve(__dirname, "uploads")));

// app.get("/", (req, res) => {
//   res.json({ success: true, message: "Rasoii API is running" });
// });
// app.get("/api/health", (req, res) => {
//   res.json({ success: true, service: "rasoii-api", timestamp: new Date().toISOString() });
// });

// app.use("/api/auth", userRouter);
// app.use("/api/foods", foodRouter);
// app.use("/api/cart", cartRouter);
// app.use("/api/orders", orderRouter);

// app.use((req, res) => {
//   res.status(404).json({ success: false, message: "API route not found" });
// });

// app.use((error, req, res, next) => {
//   console.error(error.message);
//   const message = String(error.message || "");
//   if (error.name === "MulterError" || message.includes("images are allowed")) {
//     return res.status(400).json({ success: false, message: error.message });
//   }
//   if (error.message === "Origin is not allowed by CORS") {
//     return res.status(403).json({ success: false, message: error.message });
//   }
//   return res.status(500).json({ success: false, message: "Internal server error" });
// });

// const startServer = async () => {
//   if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
//     throw new Error("JWT_SECRET must contain at least 16 characters");
//   }
//   await connectDB();
//   return app.listen(port, () => {
//     console.log("Rasoii API is running on port " + port);
//   });
// };

// if (require.main === module) {
//   startServer().catch((error) => {
//     console.error("Server startup failed:", error.message);
//     process.exit(1);
//   });
// }

// module.exports = app;
// module.exports.startServer = startServer;

require("dotenv").config();

const path = require("path");
const cors = require("cors");
const express = require("express");

const connectDB = require("./config/dbconnect");
const foodRouter = require("./Routes/Imageroute");
const userRouter = require("./Routes/Userrroute");
const cartRouter = require("./Routes/cartroute");
const orderRouter = require("./Routes/Orderroute");

const app = express();
const port = Number(process.env.PORT) || 9000;

const validateRuntimeConfig = () => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
    throw new Error("JWT_SECRET must contain at least 16 characters");
  }
};

const allowedOrigins = [
  process.env.CLIENT_URL || "http://localhost:5173",
  process.env.ADMIN_URL || "http://localhost:3000",
]
  .flatMap((origin) => String(origin).split(","))
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    credentials: true,

    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS"));
    },
  }),
);

app.use(express.json({ limit: "1mb" }));

app.use("/static", express.static(path.resolve(__dirname, "uploads")));

app.use(async (req, res, next) => {
  try {
    validateRuntimeConfig();
    await connectDB();
    next();
  } catch (error) {
    console.error("Runtime initialization failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Server configuration error",
    });
  }
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Rasoii API is running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    service: "rasoii-api",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", userRouter);
app.use("/api/foods", foodRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders", orderRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

app.use((error, req, res, next) => {
  console.error(error.message);

  const message = String(error.message || "");

  if (error.name === "MulterError" || message.includes("images are allowed")) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  if (error.message === "Origin is not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

const startServer = async () => {
  validateRuntimeConfig();
  await connectDB();

  return app.listen(port, () => {
    console.log(`Rasoii API is running on port ${port}`);
  });
};

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  });
}

module.exports = app;
module.exports.startServer = startServer;
