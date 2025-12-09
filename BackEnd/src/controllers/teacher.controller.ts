import { Request, Response, NextFunction } from 'express';
import { TeacherService } from '../services/teacher.service';
import { createTeacherSchema, updateTeacherSchema } from '../dtos/teacher.dto';

export class TeacherController {
  constructor(private teacherService: TeacherService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { error, value } = createTeacherSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const teacher = await this.teacherService.createTeacher(value);
      res.status(201).json({ success: true, data: teacher });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const teachers = await this.teacherService.getAllTeachers();
      res.json({ success: true, data: teachers });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const teacher = await this.teacherService.getTeacherById(id);
      res.json({ success: true, data: teacher });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const { error, value } = updateTeacherSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const teacher = await this.teacherService.updateTeacher(id, value);
      res.json({ success: true, data: teacher });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      await this.teacherService.deleteTeacher(id);
      res.json({ success: true, message: 'Teacher deleted successfully' });
    } catch (error) {
      next(error);
    }
  };
}
