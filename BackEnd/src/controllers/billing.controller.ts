import { Request, Response, NextFunction } from 'express';
import { BillingService } from '../services/billing.service';

export class BillingController {
  constructor(private billingService: BillingService) {}

  getMonthlyBilling = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const year = parseInt(req.query.year as string) || new Date().getFullYear();
      const month = parseInt(req.query.month as string) || new Date().getMonth() + 1;

      const billing = await this.billingService.generateMonthlyBilling(year, month);
      res.json({ success: true, data: billing });
    } catch (error) {
      next(error);
    }
  };

  getStudentBilling = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const studentId = parseInt(req.params.studentId);
      const year = parseInt(req.query.year as string) || new Date().getFullYear();
      const month = parseInt(req.query.month as string) || new Date().getMonth() + 1;

      const billing = await this.billingService.getStudentBilling(studentId, year, month);
      res.json({ success: true, data: billing });
    } catch (error) {
      next(error);
    }
  };

  getTeacherBilling = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const teacherId = parseInt(req.params.teacherId);
      const year = parseInt(req.query.year as string) || new Date().getFullYear();
      const month = parseInt(req.query.month as string) || new Date().getMonth() + 1;

      const billing = await this.billingService.getTeacherBilling(teacherId, year, month);
      res.json({ success: true, data: billing });
    } catch (error) {
      next(error);
    }
  };
}
