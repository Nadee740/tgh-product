const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const a = process.env.MONGO_URI;
    await mongoose.connect(a);
    console.log("db Connected")
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;
