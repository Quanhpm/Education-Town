import { PrismaClient, Class, Enrollment } from '@prisma/client';
import { CreateClassDto, UpdateClassDto, EnrollStudentDto } from '../dtos/class.dto';

export class ClassRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateClassDto): Promise<Class> {
    return this.prisma.class.create({
      data: {
        name: data.name,
        description: data.description,
        teacherId: data.teacherId,
        subject: data.subject,
        schedule: data.schedule,
        maxStudents: data.maxStudents,
        defaultStudentFeePerSession: data.defaultStudentFeePerSession,
      },
      include: {
        teacher: true,
      },
    });
  }

  async findAll(): Promise<Class[]> {
    return this.prisma.class.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        teacher: true,
        _count: {
          select: {
            enrollments: true,
            sessions: true,
          },
        },
      },
    });
  }

  async findById(id: number): Promise<Class | null> {
    return this.prisma.class.findUnique({
      where: { id },
      include: {
        teacher: true,
        enrollments: {
          include: {
            student: true,
          },
        },
        sessions: {
          orderBy: { taughtAt: 'desc' },
          take: 10,
        },
      },
    });
  }

  async update(id: number, data: UpdateClassDto): Promise<Class> {
    return this.prisma.class.update({
      where: { id },
      data,
      include: {
        teacher: true,
      },
    });
  }

  async delete(id: number): Promise<Class> {
    return this.prisma.class.delete({
      where: { id },
    });
  }

  async enrollStudent(classId: number, data: EnrollStudentDto): Promise<Enrollment> {
    return this.prisma.enrollment.create({
      data: {
        classId,
        studentId: data.studentId,
        studentFeePerSession: data.studentFeePerSession,
      },
      include: {
        student: true,
        class: true,
      },
    });
  }

  async unenrollStudent(classId: number, studentId: number): Promise<Enrollment> {
    return this.prisma.enrollment.delete({
      where: {
        studentId_classId: {
          classId,
          studentId,
        },
      },
    });
  }

  async getEnrollment(classId: number, studentId: number): Promise<Enrollment | null> {
    return this.prisma.enrollment.findUnique({
      where: {
        studentId_classId: {
          classId,
          studentId,
        },
      },
    });
  }

  async countEnrollments(classId: number): Promise<number> {
    return this.prisma.enrollment.count({
      where: { classId },
    });
  }
}
