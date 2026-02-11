const express = require("express");
const {
  getMyTasks,
  updateTaskStatus,
} = require("../controller/task");
const { authenticate } = require("../middleware/auth.js");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Student task management APIs
 */

/**
 * @swagger
 * /api/tasks/my-tasks:
 *   get:
 *     summary: Get tasks assigned to the logged-in student
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks for the authenticated user
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: 64f123abc123abc123abc123
 *                   title:
 *                     type: string
 *                     example: Complete Assignment
 *                   description:
 *                     type: string
 *                     example: Finish the math assignment
 *                   dueTime:
 *                     type: string
 *                     format: date-time
 *                     example: 2026-02-15T10:00:00Z
 *                   status:
 *                     type: string
 *                     enum: [pending, overdue, completed]
 *                     example: pending
 *       401:
 *         description: Unauthorized (missing or invalid token)
 */
router.get("/my-tasks", authenticate, getMyTasks);

/**
 * @swagger
 * /api/tasks/update/{taskId}:
 *   patch:
 *     summary: Update task status
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the task
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, overdue, completed]
 *                 example: completed
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       400:
 *         description: Invalid request
 *       401:
 *         description: Unauthorized
 */
router.patch("/update/:taskId", authenticate, updateTaskStatus);

module.exports = router;
