// const mongoose = require("mongoose");

// const connectDB = async () => {
//   if (!process.env.MONGO_URI) {
//     throw new Error("MONGO_URI is not configured. Add it to backend/.env.");
//   }

//   if (mongoose.connection.readyState === 1) {
//     return mongoose.connection;
//   }

//   await mongoose.connect(process.env.MONGO_URI);
//   console.log("Connected to MongoDB");
//   return mongoose.connection;
// };

// module.exports = connectDB;

const mongoose = require("mongoose");

let connectionPromise = null;

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured. Add it to backend/.env.");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI)
      .then((connection) => {
        console.log("Connected to MongoDB");
        return connection;
      });
  }

  const pendingConnection = connectionPromise;

  try {
    await pendingConnection;
  } finally {
    if (connectionPromise === pendingConnection) {
      connectionPromise = null;
    }
  }

  return mongoose.connection;
};

module.exports = connectDB;
