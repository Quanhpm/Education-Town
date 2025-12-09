import { Router } from 'express';
import { SessionController } from '../controllers/session.controller';
import { SessionService } from '../services/session.service';
import { SessionRepository } from '../repositories/session.repository';
import { ClassRepository } from '../repositories/class.repository';
import prisma from '../config/prisma';

const router = Router();

const sessionRepository = new SessionRepository(prisma);
const classRepository = new ClassRepository(prisma);
const sessionService = new SessionService(sessionRepository, classRepository);
const sessionController = new SessionController(sessionService);

/**
 * @swagger
 * tags:
 *   name: Sessions
 *   description: Session and attendance management APIs
 */

/**
 * @swagger
 * /api/sessions:
 *   post:
 *     summary: Create a new session (buổi học)
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - classId
 *               - taughtAt
 *               - durationHour
 *             properties:
 *               classId:
 *                 type: integer
 *                 example: 1
 *               taughtAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-12-09T18:00:00Z"
 *               durationHour:
 *                 type: number
 *                 example: 2
 *     responses:
 *       201:
 *         description: Session created successfully
 */
router.post('/', sessionController.create);

/**
 * @swagger
 * /api/sessions:
 *   get:
 *     summary: Get all sessions
 *     tags: [Sessions]
 *     parameters:
 *       - in: query
 *         name: classId
 *         schema:
 *           type: integer
 *         description: Filter sessions by class ID
 *     responses:
 *       200:
 *         description: List of sessions
 */
router.get('/', sessionController.getAll);

/**
 * @swagger
 * /api/sessions/{id}:
 *   get:
 *     summary: Get session by ID with attendances
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Session details with attendance list
 */
router.get('/:id', sessionController.getById);

/**
 * @swagger
 * /api/sessions/{id}:
 *   delete:
 *     summary: Delete session
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Session deleted successfully
 */
router.delete('/:id', sessionController.delete);

/**
 * @swagger
 * /api/sessions/{id}/attendance:
 *   post:
 *     summary: Mark attendance for one student
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Session ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - flag
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               flag:
 *                 type: string
 *                 enum: [PRESENT, ABSENT]
 *                 example: "PRESENT"
 *     responses:
 *       200:
 *         description: Attendance marked successfully
 */
router.post('/:id/attendance', sessionController.markAttendance);

/**
 * @swagger
 * /api/sessions/{id}/attendance/bulk:
 *   post:
 *     summary: Mark attendance for multiple students at once
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Session ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - attendances
 *             properties:
 *               attendances:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - studentId
 *                     - flag
 *                   properties:
 *                     studentId:
 *                       type: integer
 *                     flag:
 *                       type: string
 *                       enum: [PRESENT, ABSENT]
 *                 example:
 *                   - studentId: 1
 *                     flag: "PRESENT"
 *                   - studentId: 2
 *                     flag: "PRESENT"
 *                   - studentId: 3
 *                     flag: "ABSENT"
 *     responses:
 *       200:
 *         description: Bulk attendance marked successfully
 */
router.post('/:id/attendance/bulk', sessionController.bulkMarkAttendance);

/**
 * @swagger
 * /api/sessions/{id}/attendance:
 *   get:
 *     summary: Get all attendances for a session
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Session ID
 *     responses:
 *       200:
 *         description: List of attendances for this session
 */
router.get('/:id/attendance', sessionController.getAttendances);

export default router;
