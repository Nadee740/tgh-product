const express = require("express");
const {
  addStudent,
  assignTask,
  getAllStudents,
  getStudentTasks,
} = require("../controller/admin.js");

const { authenticate, authorizeAdmin } = require("../middleware/auth.js");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin management APIs
 */

/**
 * @swagger
 * /api/admin/get-all-students:
 *   get:
 *     summary: Get all students (excluding admins)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of students
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get("/get-all-students", authenticate, authorizeAdmin, getAllStudents);

/**
 * @swagger
 * /api/admin/get-student-tasks/{studentId}:
 *   get:
 *     summary: Get tasks assigned to a specific student
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the student
 *     responses:
 *       200:
 *         description: Student tasks fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get(
  "/get-student-tasks/:studentId",
  authenticate,
  authorizeAdmin,
  getStudentTasks
);

/**
 * @swagger
 * /api/admin/add-student:
 *   post:
 *     summary: Add a new student
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@test.com
 *               password:
 *                 type: string
 *                 example: 123456
 *               department:
 *                 type: string
 *                 example: Computer Science
 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post("/add-student", authenticate, authorizeAdmin, addStudent);

/**
 * @swagger
 * /api/admin/assign-task:
 *   post:
 *     summary: Assign a task to a student
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - title
 *               - dueTime
 *             properties:
 *               studentId:
 *                 type: string
 *                 example: 64f123abc123abc123abc123
 *               title:
 *                 type: string
 *                 example: Complete Assignment
 *               description:
 *                 type: string
 *                 example: Finish the math assignment
 *               dueTime:
 *                 type: string
 *                 format: date-time
 *                 example: 2026-02-15T10:00:00Z
 *     responses:
 *       201:
 *         description: Task assigned successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post("/assign-task", authenticate, authorizeAdmin, assignTask);

module.exports = router;
