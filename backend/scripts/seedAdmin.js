require("dotenv").config();
const bcrypt = require("bcrypt");
const connectDB = require("../config/dbconnect");
const UserModel = require("../model/userrmodel");

const seedAdmin = async () => {
  const name = String(process.env.ADMIN_NAME || "Rasoii Admin").trim();
  const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || "");

  if (!email || password.length < 8) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 8 characters in .env");
  }

  await connectDB();
  const hashedPassword = await bcrypt.hash(password, 12);
  await UserModel.findOneAndUpdate(
    { email },
    { name, email, password: hashedPassword, role: "admin" },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log("Admin account is ready for " + email);
  process.exit(0);
};

seedAdmin().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
