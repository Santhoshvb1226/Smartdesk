const express = require("express");
const router = express.Router();

const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
const { registerSchema, loginSchema } = require("../validators/auth.validator");
const { register, login, me } = require("../controllers/auth.controller");

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/me", protect, me);

module.exports = router;