import { Router } from 'express';
import teacherRoutes from './teacher.routes';
import studentRoutes from './student.routes';
import classRoutes from './class.routes';
import sessionRoutes from './session.routes';
import billingRoutes from './billing.routes';

const router = Router();

router.use('/teachers', teacherRoutes);
router.use('/students', studentRoutes);
router.use('/classes', classRoutes);
router.use('/sessions', sessionRoutes);
router.use('/billing', billingRoutes);

export default router;
