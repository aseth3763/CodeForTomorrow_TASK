const express = require("express");
const authMiddleware = require("../middlewares/auth");
const { addService, getServices, updateService, deleteService } = require("../controllers/serviceController");

const router = express.Router();

router.post("/category/:categoryId/service", authMiddleware, addService);
router.get("/category/:categoryId/services", authMiddleware, getServices);
router.put("/category/:categoryId/service/:serviceId", authMiddleware, updateService);
router.delete("/category/:categoryId/service/:serviceId", authMiddleware, deleteService);

module.exports = router;