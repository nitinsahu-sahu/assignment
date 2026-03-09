const router = require("express").Router();
const user = require("../controllers/userController");
const { verifyToken } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");

router.get("/", verifyToken, user.getUsers);
router.get("/:id", verifyToken, user.getUserById);
router.delete("/:id", verifyToken, isAdmin, user.deleteUser);

module.exports = router;