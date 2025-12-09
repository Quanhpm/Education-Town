import { Router } from 'express';
import { BillingController } from '../controllers/billing.controller';
import { BillingService } from '../services/billing.service';
import prisma from '../config/prisma';

const router = Router();

const billingService = new BillingService(prisma);
const billingController = new BillingController(billingService);

/**
 * @swagger
 * /api/billing/monthly:
 *   get:
 *     summary: Get monthly billing report for entire center
 *     tags: [Billing]
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Monthly billing report
 */
router.get('/monthly', billingController.getMonthlyBilling);

/**
 * @swagger
 * /api/billing/students/{studentId}:
 *   get:
 *     summary: Get billing for a specific student
 *     tags: [Billing]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student billing details
 */
router.get('/students/:studentId', billingController.getStudentBilling);

/**
 * @swagger
 * /api/billing/teachers/{teacherId}:
 *   get:
 *     summary: Get salary calculation for a specific teacher
 *     tags: [Billing]
 *     parameters:
 *       - in: path
 *         name: teacherId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Teacher salary details
 */
router.get('/teachers/:teacherId', billingController.getTeacherBilling);

export default router;
