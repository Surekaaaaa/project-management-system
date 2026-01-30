const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const admin = require("../middleware/admin.middleware");
const {
  createUser,
  getAllUsers,
  updateUser,
  deleteUser,
  getDeletedUsers,
  restoreUser,
  permanentDeleteUser
} = require("../controllers/admin.controller");

router.post("/create-user", auth, admin, createUser);
router.get("/users", auth, admin, getAllUsers);
router.get("/users/trash", auth, admin, getDeletedUsers);
router.put("/users/:id", auth, admin, updateUser);
router.put("/users/:id/restore", auth, admin, restoreUser);
router.delete("/users/:id", auth, admin, deleteUser);
router.delete("/users/:id/permanent", auth, admin, permanentDeleteUser);

module.exports = router;
