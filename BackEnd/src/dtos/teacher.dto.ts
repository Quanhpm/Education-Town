import Joi from 'joi';

export interface CreateTeacherDto {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  experience?: number;
  ratePerStudentSession?: number;
}

export interface UpdateTeacherDto {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  experience?: number;
  ratePerStudentSession?: number;
}

export const createTeacherSchema = Joi.object<CreateTeacherDto>({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9]{10,11}$/).optional(),
  subject: Joi.string().min(2).max(50).required(),
  experience: Joi.number().integer().min(0).optional(),
  ratePerStudentSession: Joi.number().positive().optional(),
});

export const updateTeacherSchema = Joi.object<UpdateTeacherDto>({
  name: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional(),
  phone: Joi.string().pattern(/^[0-9]{10,11}$/).optional(),
  subject: Joi.string().min(2).max(50).optional(),
  experience: Joi.number().integer().min(0).optional(),
  ratePerStudentSession: Joi.number().positive().optional(),
});
