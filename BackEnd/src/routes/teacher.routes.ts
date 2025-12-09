import { Router } from 'express';
import { TeacherController } from '../controllers/teacher.controller';
import { TeacherService } from '../services/teacher.service';
import { TeacherRepository } from '../repositories/teacher.repository';
import prisma from '../config/prisma';

const router = Router();

const teacherRepository = new TeacherRepository(prisma);
const teacherService = new TeacherService(teacherRepository);
const teacherController = new TeacherController(teacherService);

/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: Teacher management APIs
 */

/**
 * @swagger
 * /api/teachers:
 *   post:
 *     summary: Create a new teacher
 *     tags: [Teachers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - subject
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Nguyễn Văn A"
 *               email:
 *                 type: string
 *                 example: "nguyenvana@edutown.vn"
 *               phone:
 *                 type: string
 *                 example: "0901234567"
 *               subject:
 *                 type: string
 *                 example: "Toán"
 *               experience:
 *                 type: integer
 *                 example: 5
 *               ratePerStudentSession:
 *                 type: number
 *                 example: 50000
 *     responses:
 *       201:
 *         description: Teacher created successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Email already exists
 */
router.post('/', teacherController.create);

/**
 * @swagger
 * /api/teachers:
 *   get:
 *     summary: Get all teachers
 *     tags: [Teachers]
 *     responses:
 *       200:
 *         description: List of all teachers
 */
router.get('/', teacherController.getAll);

/**
 * @swagger
 * /api/teachers/{id}:
 *   get:
 *     summary: Get teacher by ID
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Teacher ID
 *     responses:
 *       200:
 *         description: Teacher details
 *       404:
 *         description: Teacher not found
 */
router.get('/:id', teacherController.getById);

/**
 * @swagger
 * /api/teachers/{id}:
 *   put:
 *     summary: Update teacher
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               subject:
 *                 type: string
 *               experience:
 *                 type: integer
 *               ratePerStudentSession:
 *                 type: number
 *     responses:
 *       200:
 *         description: Teacher updated successfully
 *       404:
 *         description: Teacher not found
 */
router.put('/:id', teacherController.update);

/**
 * @swagger
 * /api/teachers/{id}:
 *   delete:
 *     summary: Delete teacher
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Teacher deleted successfully
 *       404:
 *         description: Teacher not found
 */
router.delete('/:id', teacherController.delete);

export default router;
