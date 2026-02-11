const Task = require("../model/Task");

const getMyTasks = async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user._id });
  res.json(tasks);
};

const updateTaskStatus = async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body;

  await Task.findByIdAndUpdate(taskId, { status });

  res.json({ message: "Task updated" });
};

module.exports = {
  getMyTasks,
  updateTaskStatus,
};
