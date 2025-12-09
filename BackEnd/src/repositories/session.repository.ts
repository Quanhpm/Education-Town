import { PrismaClient, Session, StudentAttendance, AttendanceFlag } from '@prisma/client';
import { CreateSessionDto, MarkAttendanceDto } from '../dtos/session.dto';

export class SessionRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateSessionDto): Promise<Session> {
    return this.prisma.session.create({
      data: {
        classId: data.classId,
        taughtAt: data.taughtAt,
        durationHour: data.durationHour,
      },
      include: {
        class: {
          include: {
            teacher: true,
          },
        },
      },
    });
  }

  async findAll(classId?: number): Promise<Session[]> {
    return this.prisma.session.findMany({
      where: classId ? { classId } : undefined,
      orderBy: { taughtAt: 'desc' },
      include: {
        class: {
          include: {
            teacher: true,
          },
        },
        _count: {
          select: {
            attendances: true,
          },
        },
      },
    });
  }

  async findById(id: number): Promise<Session | null> {
    return this.prisma.session.findUnique({
      where: { id },
      include: {
        class: {
          include: {
            teacher: true,
            enrollments: {
              include: {
                student: true,
              },
            },
          },
        },
        attendances: {
          include: {
            student: true,
          },
        },
      },
    });
  }

  async delete(id: number): Promise<Session> {
    return this.prisma.session.delete({
      where: { id },
    });
  }

  async markAttendance(
    sessionId: number,
    studentId: number,
    flag: AttendanceFlag
  ): Promise<StudentAttendance> {
    return this.prisma.studentAttendance.upsert({
      where: {
        sessionId_studentId: {
          sessionId,
          studentId,
        },
      },
      create: {
        sessionId,
        studentId,
        flag,
      },
      update: {
        flag,
      },
      include: {
        student: true,
        session: true,
      },
    });
  }

  async bulkMarkAttendance(
    sessionId: number,
    attendances: MarkAttendanceDto[]
  ): Promise<number> {
    const operations = attendances.map((att) =>
      this.prisma.studentAttendance.upsert({
        where: {
          sessionId_studentId: {
            sessionId,
            studentId: att.studentId,
          },
        },
        create: {
          sessionId,
          studentId: att.studentId,
          flag: att.flag,
        },
        update: {
          flag: att.flag,
        },
      })
    );

    const results = await this.prisma.$transaction(operations);
    return results.length;
  }

  async getAttendancesBySession(sessionId: number): Promise<StudentAttendance[]> {
    return this.prisma.studentAttendance.findMany({
      where: { sessionId },
      include: {
        student: true,
      },
    });
  }
}
