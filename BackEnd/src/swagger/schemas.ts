/**
 * @swagger
 * components:
 *   schemas:
 *     Teacher:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         subject:
 *           type: string
 *         experience:
 *           type: integer
 *         ratePerStudentSession:
 *           type: number
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     
 *     Student:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         parentPhone:
 *           type: string
 *         parentName:
 *           type: string
 *         grade:
 *           type: string
 *         dateOfBirth:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     
 *     Class:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         teacherId:
 *           type: integer
 *         subject:
 *           type: string
 *         schedule:
 *           type: string
 *         maxStudents:
 *           type: integer
 *         defaultStudentFeePerSession:
 *           type: number
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     
 *     Session:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         classId:
 *           type: integer
 *         taughtAt:
 *           type: string
 *           format: date-time
 *         durationHour:
 *           type: number
 *     
 *     Attendance:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         sessionId:
 *           type: integer
 *         studentId:
 *           type: integer
 *         flag:
 *           type: string
 *           enum: [PRESENT, ABSENT]
 */
