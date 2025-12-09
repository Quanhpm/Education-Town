import Joi from 'joi';
import { AttendanceFlag } from '@prisma/client';

export interface CreateSessionDto {
  classId: number;
  taughtAt: Date;
  durationHour: number;
}

export interface MarkAttendanceDto {
  studentId: number;
  flag: AttendanceFlag;
}

export interface BulkMarkAttendanceDto {
  attendances: MarkAttendanceDto[];
}

export const createSessionSchema = Joi.object<CreateSessionDto>({
  classId: Joi.number().integer().positive().required(),
  taughtAt: Joi.date().required(),
  durationHour: Joi.number().positive().required(),
});

export const markAttendanceSchema = Joi.object<MarkAttendanceDto>({
  studentId: Joi.number().integer().positive().required(),
  flag: Joi.string().valid('PRESENT', 'ABSENT').required(),
});

export const bulkMarkAttendanceSchema = Joi.object<BulkMarkAttendanceDto>({
  attendances: Joi.array().items(markAttendanceSchema).min(1).required(),
});
