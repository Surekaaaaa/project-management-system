const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    const populatedTask = await Task.findById(task._id).populate("assignedTo", "name email");
    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: "Error creating task", error: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("assignedTo", "name email");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Error updating task", error: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    // Soft delete - move to trash
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task moved to trash" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting task", error: error.message });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    const { status, includeDeleted } = req.query;

    let filter = {};

    // By default, exclude deleted tasks
    if (includeDeleted !== 'true') {
      filter.isDeleted = { $ne: true };
    }

    // Filter by status if provided
    if (status) {
      filter.status = status;
    }

    const tasks = await Task.find(filter)
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tasks", error: error.message });
  }
};

exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("assignedTo", "name email");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Error fetching task", error: error.message });
  }
};

exports.restoreTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { isDeleted: false },
      { new: true }
    ).populate("assignedTo", "name email");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task restored", task });
  } catch (error) {
    res.status(500).json({ message: "Error restoring task", error: error.message });
  }
};

exports.permanentDeleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task permanently deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting task", error: error.message });
  }
};

exports.getTrashedTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ isDeleted: true })
      .populate("assignedTo", "name email")
      .sort({ updatedAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching trashed tasks", error: error.message });
  }
};
