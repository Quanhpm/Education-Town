import { Request, Response, NextFunction } from 'express';
import { SessionService } from '../services/session.service';
import {
  createSessionSchema,
  bulkMarkAttendanceSchema,
} from '../dtos/session.dto';
import { AttendanceFlag } from '@prisma/client';

export class SessionController {
  constructor(private sessionService: SessionService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { error, value } = createSessionSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const session = await this.sessionService.createSession(value);
      res.status(201).json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const classId = req.query.classId ? parseInt(req.query.classId as string) : undefined;
      const sessions = await this.sessionService.getAllSessions(classId);
      res.json({ success: true, data: sessions });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const session = await this.sessionService.getSessionById(id);
      res.json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      await this.sessionService.deleteSession(id);
      res.json({ success: true, message: 'Session deleted successfully' });
    } catch (error) {
      next(error);
    }
  };

  markAttendance = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sessionId = parseInt(req.params.id);
      const { studentId, flag } = req.body;

      if (!studentId || !flag) {
        return res.status(400).json({ error: 'studentId and flag are required' });
      }

      const attendance = await this.sessionService.markAttendance(
        sessionId,
        studentId,
        flag as AttendanceFlag
      );
      res.json({ success: true, data: attendance });
    } catch (error) {
      next(error);
    }
  };

  bulkMarkAttendance = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sessionId = parseInt(req.params.id);
      const { error, value } = bulkMarkAttendanceSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const result = await this.sessionService.bulkMarkAttendance(sessionId, value);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getAttendances = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sessionId = parseInt(req.params.id);
      const attendances = await this.sessionService.getAttendancesBySession(sessionId);
      res.json({ success: true, data: attendances });
    } catch (error) {
      next(error);
    }
  };
}
