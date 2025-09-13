const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log("Mongodb connected :", conn.connection.host);
  } catch (error) {
    console.error("Mongodb connection error : ", error);
  }
};

module.exports = connectDB;
