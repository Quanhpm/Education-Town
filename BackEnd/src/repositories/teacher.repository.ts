import { PrismaClient, Teacher } from '@prisma/client';
import { CreateTeacherDto, UpdateTeacherDto } from '../dtos/teacher.dto';

export class TeacherRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateTeacherDto): Promise<Teacher> {
    return this.prisma.teacher.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        experience: data.experience,
        ratePerStudentSession: data.ratePerStudentSession,
      },
    });
  }

  async findAll(): Promise<Teacher[]> {
    return this.prisma.teacher.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: number): Promise<Teacher | null> {
    return this.prisma.teacher.findUnique({
      where: { id },
      include: {
        classes: {
          include: {
            enrollments: true,
          },
        },
      },
    });
  }

  async findByEmail(email: string): Promise<Teacher | null> {
    return this.prisma.teacher.findUnique({
      where: { email },
    });
  }

  async update(id: number, data: UpdateTeacherDto): Promise<Teacher> {
    return this.prisma.teacher.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Teacher> {
    return this.prisma.teacher.delete({
      where: { id },
    });
  }
}
