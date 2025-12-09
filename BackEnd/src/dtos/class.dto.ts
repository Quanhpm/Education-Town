import Joi from 'joi';

export interface CreateClassDto {
  name: string;
  description?: string;
  teacherId: number;
  subject: string;
  schedule: string;
  maxStudents?: number;
  defaultStudentFeePerSession?: number;
}

export interface UpdateClassDto {
  name?: string;
  description?: string;
  teacherId?: number;
  subject?: string;
  schedule?: string;
  maxStudents?: number;
  defaultStudentFeePerSession?: number;
}

export interface EnrollStudentDto {
  studentId: number;
  studentFeePerSession?: number; // Nếu không truyền sẽ lấy defaultStudentFeePerSession
}

export const createClassSchema = Joi.object<CreateClassDto>({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().max(500).optional(),
  teacherId: Joi.number().integer().positive().required(),
  subject: Joi.string().min(2).max(50).required(),
  schedule: Joi.string().min(2).max(200).required(),
  maxStudents: Joi.number().integer().positive().optional(),
  defaultStudentFeePerSession: Joi.number().positive().optional(),
});

export const updateClassSchema = Joi.object<UpdateClassDto>({
  name: Joi.string().min(2).max(100).optional(),
  description: Joi.string().max(500).optional(),
  teacherId: Joi.number().integer().positive().optional(),
  subject: Joi.string().min(2).max(50).optional(),
  schedule: Joi.string().min(2).max(200).optional(),
  maxStudents: Joi.number().integer().positive().optional(),
  defaultStudentFeePerSession: Joi.number().positive().optional(),
});

export const enrollStudentSchema = Joi.object<EnrollStudentDto>({
  studentId: Joi.number().integer().positive().required(),
  studentFeePerSession: Joi.number().positive().optional(),
});
