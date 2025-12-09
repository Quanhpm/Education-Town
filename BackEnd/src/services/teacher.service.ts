import { Teacher } from '@prisma/client';
import { TeacherRepository } from '../repositories/teacher.repository';
import { CreateTeacherDto, UpdateTeacherDto } from '../dtos/teacher.dto';
import { NotFoundError, ConflictError } from '../errors/AppError';

export class TeacherService {
  constructor(private teacherRepository: TeacherRepository) {}

  async createTeacher(data: CreateTeacherDto): Promise<Teacher> {
    // Check if email already exists
    const existingTeacher = await this.teacherRepository.findByEmail(data.email);
    if (existingTeacher) {
      throw new ConflictError('Email already exists');
    }

    return this.teacherRepository.create(data);
  }

  async getAllTeachers(): Promise<Teacher[]> {
    return this.teacherRepository.findAll();
  }

  async getTeacherById(id: number): Promise<Teacher> {
    const teacher = await this.teacherRepository.findById(id);
    if (!teacher) {
      throw new NotFoundError('Teacher', id);
    }
    return teacher;
  }

  async updateTeacher(id: number, data: UpdateTeacherDto): Promise<Teacher> {
    const teacher = await this.teacherRepository.findById(id);
    if (!teacher) {
      throw new NotFoundError('Teacher', id);
    }

    // Check email conflict if email is being updated
    if (data.email && data.email !== teacher.email) {
      const existingTeacher = await this.teacherRepository.findByEmail(data.email);
      if (existingTeacher) {
        throw new ConflictError('Email already exists');
      }
    }

    return this.teacherRepository.update(id, data);
  }

  async deleteTeacher(id: number): Promise<void> {
    const teacher = await this.teacherRepository.findById(id);
    if (!teacher) {
      throw new NotFoundError('Teacher', id);
    }

    await this.teacherRepository.delete(id);
  }
}
