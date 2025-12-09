import { Request, Response, NextFunction } from 'express';
import { ClassService } from '../services/class.service';
import {
  createClassSchema,
  updateClassSchema,
  enrollStudentSchema,
} from '../dtos/class.dto';

export class ClassController {
  constructor(private classService: ClassService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { error, value } = createClassSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const classData = await this.classService.createClass(value);
      res.status(201).json({ success: true, data: classData });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const classes = await this.classService.getAllClasses();
      res.json({ success: true, data: classes });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const classData = await this.classService.getClassById(id);
      res.json({ success: true, data: classData });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const { error, value } = updateClassSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const classData = await this.classService.updateClass(id, value);
      res.json({ success: true, data: classData });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      await this.classService.deleteClass(id);
      res.json({ success: true, message: 'Class deleted successfully' });
    } catch (error) {
      next(error);
    }
  };

  enrollStudent = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const classId = parseInt(req.params.id);
      const { error, value } = enrollStudentSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const enrollment = await this.classService.enrollStudent(classId, value);
      res.status(201).json({ success: true, data: enrollment });
    } catch (error) {
      next(error);
    }
  };

  unenrollStudent = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const classId = parseInt(req.params.id);
      const studentId = parseInt(req.params.studentId);

      await this.classService.unenrollStudent(classId, studentId);
      res.json({ success: true, message: 'Student unenrolled successfully' });
    } catch (error) {
      next(error);
    }
  };
}
