import { Request, Response, NextFunction } from 'express';
import { StudentService } from '../services/student.service';
import { createStudentSchema, updateStudentSchema } from '../dtos/student.dto';

export class StudentController {
  constructor(private studentService: StudentService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { error, value } = createStudentSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const student = await this.studentService.createStudent(value);
      res.status(201).json({ success: true, data: student });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const students = await this.studentService.getAllStudents();
      res.json({ success: true, data: students });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const student = await this.studentService.getStudentById(id);
      res.json({ success: true, data: student });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const { error, value } = updateStudentSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const student = await this.studentService.updateStudent(id, value);
      res.json({ success: true, data: student });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      await this.studentService.deleteStudent(id);
      res.json({ success: true, message: 'Student deleted successfully' });
    } catch (error) {
      next(error);
    }
  };
}
