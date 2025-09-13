const dotenv = require("dotenv")
const connectDB = require("./config/db")
dotenv.config()

const app = require("./app")
const { connect } = require("mongoose")
const PORT = process.env.PORT || 5001

connectDB()

app.listen(PORT, () => {
  console.log(`Server running on port : ${PORT}`);
});
