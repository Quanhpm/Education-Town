import { Router } from 'express';
import { ClassController } from '../controllers/class.controller';
import { ClassService } from '../services/class.service';
import { ClassRepository } from '../repositories/class.repository';
import { TeacherRepository } from '../repositories/teacher.repository';
import { StudentRepository } from '../repositories/student.repository';
import prisma from '../config/prisma';

const router = Router();

const classRepository = new ClassRepository(prisma);
const teacherRepository = new TeacherRepository(prisma);
const studentRepository = new StudentRepository(prisma);
const classService = new ClassService(classRepository, teacherRepository, studentRepository);
const classController = new ClassController(classService);

/**
 * @swagger
 * tags:
 *   name: Classes
 *   description: Class management APIs
 */

/**
 * @swagger
 * /api/classes:
 *   post:
 *     summary: Create a new class
 *     tags: [Classes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - teacherId
 *               - subject
 *               - schedule
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Toán 10A"
 *               description:
 *                 type: string
 *                 example: "Lớp Toán nâng cao"
 *               teacherId:
 *                 type: integer
 *                 example: 1
 *               subject:
 *                 type: string
 *                 example: "Toán"
 *               schedule:
 *                 type: string
 *                 example: "Thứ 2, 4, 6 - 18:00-20:00"
 *               maxStudents:
 *                 type: integer
 *                 example: 20
 *               defaultStudentFeePerSession:
 *                 type: number
 *                 example: 100000
 *     responses:
 *       201:
 *         description: Class created successfully
 */
router.post('/', classController.create);

/**
 * @swagger
 * /api/classes:
 *   get:
 *     summary: Get all classes
 *     tags: [Classes]
 *     responses:
 *       200:
 *         description: List of all classes
 */
router.get('/', classController.getAll);

/**
 * @swagger
 * /api/classes/{id}:
 *   get:
 *     summary: Get class by ID
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Class details with enrolled students
 */
router.get('/:id', classController.getById);

/**
 * @swagger
 * /api/classes/{id}:
 *   put:
 *     summary: Update class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               teacherId:
 *                 type: integer
 *               schedule:
 *                 type: string
 *               defaultStudentFeePerSession:
 *                 type: number
 *     responses:
 *       200:
 *         description: Class updated successfully
 */
router.put('/:id', classController.update);

/**
 * @swagger
 * /api/classes/{id}:
 *   delete:
 *     summary: Delete class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Class deleted successfully
 */
router.delete('/:id', classController.delete);

/**
 * @swagger
 * /api/classes/{id}/enroll:
 *   post:
 *     summary: Enroll a student to class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Class ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               studentFeePerSession:
 *                 type: number
 *                 example: 100000
 *                 description: Custom fee for this student (optional)
 *     responses:
 *       201:
 *         description: Student enrolled successfully
 */
router.post('/:id/enroll', classController.enrollStudent);

/**
 * @swagger
 * /api/classes/{id}/students/{studentId}:
 *   delete:
 *     summary: Unenroll a student from class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Class ID
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Student unenrolled successfully
 */
router.delete('/:id/students/:studentId', classController.unenrollStudent);

export default router;
