const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const admin = require("../middleware/admin.middleware");
const {
  createTask,
  updateTask,
  deleteTask,
  getAllTasks,
  getTask,
  restoreTask,
  permanentDeleteTask,
  getTrashedTasks
} = require("../controllers/task.controller");

router.post("/", auth, admin, createTask);
router.get("/", auth, getAllTasks);
router.get("/trash", auth, admin, getTrashedTasks);
router.get("/:id", auth, getTask);
router.put("/:id", auth, admin, updateTask);
router.delete("/:id", auth, admin, deleteTask);
router.put("/:id/restore", auth, admin, restoreTask);
router.delete("/:id/permanent", auth, admin, permanentDeleteTask);

module.exports = router;
