import { PrismaClient, Student } from '@prisma/client';
import { CreateStudentDto, UpdateStudentDto } from '../dtos/student.dto';

export class StudentRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateStudentDto): Promise<Student> {
    return this.prisma.student.create({
      data: {
        name: data.name,
        email: data.email || undefined,
        phone: data.phone || undefined,
        parentPhone: data.parentPhone,
        parentName: data.parentName || undefined,
        grade: data.grade,
        dateOfBirth: data.dateOfBirth || undefined,
      },
    });
  }

  async findAll(): Promise<Student[]> {
    return this.prisma.student.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: number): Promise<Student | null> {
    return this.prisma.student.findUnique({
      where: { id },
      include: {
        enrollments: {
          include: {
            class: {
              include: {
                teacher: true,
              },
            },
          },
        },
      },
    });
  }

  async update(id: number, data: UpdateStudentDto): Promise<Student> {
    return this.prisma.student.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Student> {
    return this.prisma.student.delete({
      where: { id },
    });
  }
}
