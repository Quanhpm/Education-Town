import { Session, StudentAttendance, AttendanceFlag } from '@prisma/client';
import { SessionRepository } from '../repositories/session.repository';
import { ClassRepository } from '../repositories/class.repository';
import { CreateSessionDto, MarkAttendanceDto, BulkMarkAttendanceDto } from '../dtos/session.dto';
import { NotFoundError, BadRequestError } from '../errors/AppError';

export class SessionService {
  constructor(
    private sessionRepository: SessionRepository,
    private classRepository: ClassRepository
  ) {}

  async createSession(data: CreateSessionDto): Promise<Session> {
    // Verify class exists
    const classData = await this.classRepository.findById(data.classId);
    if (!classData) {
      throw new NotFoundError('Class', data.classId);
    }

    return this.sessionRepository.create(data);
  }

  async getAllSessions(classId?: number): Promise<Session[]> {
    return this.sessionRepository.findAll(classId);
  }

  async getSessionById(id: number): Promise<Session> {
    const session = await this.sessionRepository.findById(id);
    if (!session) {
      throw new NotFoundError('Session', id);
    }
    return session;
  }

  async deleteSession(id: number): Promise<void> {
    const session = await this.sessionRepository.findById(id);
    if (!session) {
      throw new NotFoundError('Session', id);
    }

    await this.sessionRepository.delete(id);
  }

  async markAttendance(
    sessionId: number,
    studentId: number,
    flag: AttendanceFlag
  ): Promise<StudentAttendance> {
    const session = await this.sessionRepository.findById(sessionId);
    if (!session) {
      throw new NotFoundError('Session', sessionId);
    }

    // Verify student is enrolled in the class
    const enrollment = await this.classRepository.getEnrollment(
      session.classId,
      studentId
    );
    if (!enrollment) {
      throw new BadRequestError('Student is not enrolled in this class');
    }

    return this.sessionRepository.markAttendance(sessionId, studentId, flag);
  }

  async bulkMarkAttendance(
    sessionId: number,
    data: BulkMarkAttendanceDto
  ): Promise<{ count: number }> {
    const session = await this.sessionRepository.findById(sessionId);
    if (!session) {
      throw new NotFoundError('Session', sessionId);
    }

    // Verify all students are enrolled
    for (const attendance of data.attendances) {
      const enrollment = await this.classRepository.getEnrollment(
        session.classId,
        attendance.studentId
      );
      if (!enrollment) {
        throw new BadRequestError(
          `Student ${attendance.studentId} is not enrolled in this class`
        );
      }
    }

    const count = await this.sessionRepository.bulkMarkAttendance(
      sessionId,
      data.attendances
    );

    return { count };
  }

  async getAttendancesBySession(sessionId: number): Promise<StudentAttendance[]> {
    const session = await this.sessionRepository.findById(sessionId);
    if (!session) {
      throw new NotFoundError('Session', sessionId);
    }

    return this.sessionRepository.getAttendancesBySession(sessionId);
  }
}
