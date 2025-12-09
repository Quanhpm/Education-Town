import { Class, Enrollment } from '@prisma/client';
import { ClassRepository } from '../repositories/class.repository';
import { TeacherRepository } from '../repositories/teacher.repository';
import { StudentRepository } from '../repositories/student.repository';
import { CreateClassDto, UpdateClassDto, EnrollStudentDto } from '../dtos/class.dto';
import { NotFoundError, BadRequestError, ConflictError } from '../errors/AppError';

export class ClassService {
  constructor(
    private classRepository: ClassRepository,
    private teacherRepository: TeacherRepository,
    private studentRepository: StudentRepository
  ) {}

  async createClass(data: CreateClassDto): Promise<Class> {
    // Verify teacher exists
    const teacher = await this.teacherRepository.findById(data.teacherId);
    if (!teacher) {
      throw new NotFoundError('Teacher', data.teacherId);
    }

    return this.classRepository.create(data);
  }

  async getAllClasses(): Promise<Class[]> {
    return this.classRepository.findAll();
  }

  async getClassById(id: number): Promise<Class> {
    const classData = await this.classRepository.findById(id);
    if (!classData) {
      throw new NotFoundError('Class', id);
    }
    return classData;
  }

  async updateClass(id: number, data: UpdateClassDto): Promise<Class> {
    const classData = await this.classRepository.findById(id);
    if (!classData) {
      throw new NotFoundError('Class', id);
    }

    // Verify new teacher exists if changing teacher
    if (data.teacherId && data.teacherId !== classData.teacherId) {
      const teacher = await this.teacherRepository.findById(data.teacherId);
      if (!teacher) {
        throw new NotFoundError('Teacher', data.teacherId);
      }
    }

    return this.classRepository.update(id, data);
  }

  async deleteClass(id: number): Promise<void> {
    const classData = await this.classRepository.findById(id);
    if (!classData) {
      throw new NotFoundError('Class', id);
    }

    await this.classRepository.delete(id);
  }

  async enrollStudent(classId: number, data: EnrollStudentDto): Promise<Enrollment> {
    // Verify class exists
    const classData = await this.classRepository.findById(classId);
    if (!classData) {
      throw new NotFoundError('Class', classId);
    }

    // Verify student exists
    const student = await this.studentRepository.findById(data.studentId);
    if (!student) {
      throw new NotFoundError('Student', data.studentId);
    }

    // Check if already enrolled
    const existingEnrollment = await this.classRepository.getEnrollment(
      classId,
      data.studentId
    );
    if (existingEnrollment) {
      throw new ConflictError('Student is already enrolled in this class');
    }

    // Check max students
    if (classData.maxStudents) {
      const currentCount = await this.classRepository.countEnrollments(classId);
      if (currentCount >= classData.maxStudents) {
        throw new BadRequestError('Class has reached maximum number of students');
      }
    }

    return this.classRepository.enrollStudent(classId, data);
  }

  async unenrollStudent(classId: number, studentId: number): Promise<void> {
    // Verify enrollment exists
    const enrollment = await this.classRepository.getEnrollment(classId, studentId);
    if (!enrollment) {
      throw new NotFoundError('Enrollment');
    }

    await this.classRepository.unenrollStudent(classId, studentId);
  }
}
