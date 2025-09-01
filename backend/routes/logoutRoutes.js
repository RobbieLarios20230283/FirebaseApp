const express = require("express");
const router = express.Router();
const { logoutUser } = require("../controllers/logoutController");
const authMiddleware = require("../middlewares/authMiddleware.js");

router.post("/logout", authMiddleware, logoutUser);

module.exports = router;
