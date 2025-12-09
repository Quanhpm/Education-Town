import { Student } from '@prisma/client';
import { StudentRepository } from '../repositories/student.repository';
import { CreateStudentDto, UpdateStudentDto } from '../dtos/student.dto';
import { NotFoundError } from '../errors/AppError';

export class StudentService {
  constructor(private studentRepository: StudentRepository) {}

  async createStudent(data: CreateStudentDto): Promise<Student> {
    return this.studentRepository.create(data);
  }

  async getAllStudents(): Promise<Student[]> {
    return this.studentRepository.findAll();
  }

  async getStudentById(id: number): Promise<Student> {
    const student = await this.studentRepository.findById(id);
    if (!student) {
      throw new NotFoundError('Student', id);
    }
    return student;
  }

  async updateStudent(id: number, data: UpdateStudentDto): Promise<Student> {
    const student = await this.studentRepository.findById(id);
    if (!student) {
      throw new NotFoundError('Student', id);
    }

    return this.studentRepository.update(id, data);
  }

  async deleteStudent(id: number): Promise<void> {
    const student = await this.studentRepository.findById(id);
    if (!student) {
      throw new NotFoundError('Student', id);
    }

    await this.studentRepository.delete(id);
  }
}
