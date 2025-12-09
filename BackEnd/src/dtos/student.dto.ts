import Joi from 'joi';

export interface CreateStudentDto {
  name: string;
  email?: string;
  phone?: string;
  parentPhone: string;
  parentName?: string;
  grade: string;
  dateOfBirth?: Date;
}

export interface UpdateStudentDto {
  name?: string;
  email?: string;
  phone?: string;
  parentPhone?: string;
  parentName?: string;
  grade?: string;
  dateOfBirth?: Date;
}

export const createStudentSchema = Joi.object<CreateStudentDto>({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().optional(),
  phone: Joi.string().pattern(/^[0-9]{10,11}$/).optional(),
  parentPhone: Joi.string().pattern(/^[0-9]{10,11}$/).required(),
  parentName: Joi.string().min(2).max(100).optional(),
  grade: Joi.string().min(1).max(20).required(),
  dateOfBirth: Joi.date().optional(),
});

export const updateStudentSchema = Joi.object<UpdateStudentDto>({
  name: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional(),
  phone: Joi.string().pattern(/^[0-9]{10,11}$/).optional(),
  parentPhone: Joi.string().pattern(/^[0-9]{10,11}$/).optional(),
  parentName: Joi.string().min(2).max(100).optional(),
  grade: Joi.string().min(1).max(20).optional(),
  dateOfBirth: Joi.date().optional(),
});
