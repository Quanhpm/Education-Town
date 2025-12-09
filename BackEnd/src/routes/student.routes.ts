import { Router } from 'express';
import { StudentController } from '../controllers/student.controller';
import { StudentService } from '../services/student.service';
import { StudentRepository } from '../repositories/student.repository';
import prisma from '../config/prisma';

const router = Router();

const studentRepository = new StudentRepository(prisma);
const studentService = new StudentService(studentRepository);
const studentController = new StudentController(studentService);

/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student management APIs
 */

/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a new student
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - parentPhone
 *               - grade
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Trần Thị B"
 *               email:
 *                 type: string
 *                 example: "student@example.com"
 *               phone:
 *                 type: string
 *                 example: "0901234567"
 *               parentPhone:
 *                 type: string
 *                 example: "0912345678"
 *               parentName:
 *                 type: string
 *                 example: "Trần Văn C"
 *               grade:
 *                 type: string
 *                 example: "Lớp 10"
 *               dateOfBirth:
 *                 type: string
 *                 format: date
 *                 example: "2010-05-15"
 *     responses:
 *       201:
 *         description: Student created successfully
 */
router.post('/', studentController.create);

/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get all students
 *     tags: [Students]
 *     responses:
 *       200:
 *         description: List of all students
 */
router.get('/', studentController.getAll);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get student by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student details
 *       404:
 *         description: Student not found
 */
router.get('/:id', studentController.getById);

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     summary: Update student
 *     tags: [Students]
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
 *               parentPhone:
 *                 type: string
 *               parentName:
 *                 type: string
 *               grade:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student updated successfully
 */
router.put('/:id', studentController.update);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     summary: Delete student
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student deleted successfully
 */
router.delete('/:id', studentController.delete);

export default router;
