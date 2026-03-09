const router = require("express").Router();
const auth = require("../controllers/authController");
const googleAuth = require("../controllers/googleAuthController");
const upload = require("../middleware/upload");
const { validateRegister, validateLogin, validateForgotPassword, validateResetPassword } = require("../middleware/validator");
const { verifyToken } = require("../middleware/authMiddleware");

// Registration and Login
router.post("/register", upload.single("image"), validateRegister, auth.register);
router.post("/login", validateLogin, auth.login);
router.get("/verify-email/:token", auth.verifyEmail);

// Password Reset
router.post("/forgot-password", validateForgotPassword, auth.forgotPassword);
router.post("/reset-password/:token", validateResetPassword, auth.resetPassword);

// Token Management
router.post("/refresh-token", auth.refreshToken);
router.post("/logout", verifyToken, auth.logout);

// Profile Management
router.get("/profile", verifyToken, auth.getProfile);
router.put("/profile", verifyToken, upload.single("image"), auth.updateProfile);

// Google Auth
router.post("/google", googleAuth.googleAuth);

module.exports = router;