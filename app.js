const express = require("express")
const authRoutes = require("./routes/authRoutes")
const categoryRoutes = require("./routes/categoryRoutes")
const serviceRoutes = require("./routes/serviceRoutes")

const app = express()
app.use(express.json())

app.use("/auth",authRoutes)
app.use("/api",categoryRoutes)
app.use("/api",serviceRoutes)

module.exports = app