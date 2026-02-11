const User = require("../model/User");
const Task = require("../model/Task");
const bcrypt = require("bcryptjs");

const addStudent = async (req, res) => {
  const { name, email, department, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const student = new User({
    name,
    email,
    department,
    password: hashedPassword,
    role: "student",
  });

  await student.save();

  res.status(201).json({ message: "Student created successfully" });
};

const getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: { $ne: "admin" } }); 
    res.status(201).json({ message: "fetched students", students });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const getStudentTasks = async (req, res) => {
  const { studentId } = req.params;
  const tasks = await Task.find({ assignedTo: studentId });
  res.status(201).json({ message: "fetched student tasks", tasks });
};

const assignTask = async (req, res) => {
  const { studentId, title, description, dueTime } = req.body;

  const task = new Task({
    title,
    description,
    dueTime,
    assignedTo: studentId,
  });

  await task.save();

  res.status(201).json({ message: "Task assigned", task });
};

module.exports = {
  getAllStudents,
  getStudentTasks,
  addStudent,
  assignTask,
};
