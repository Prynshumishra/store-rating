import { z } from 'zod';

export const nameSchema = z.string().min(20, 'Min 20 characters').max(60, 'Max 60 characters');
export const addressSchema = z.string().min(1, 'Required').max(400, 'Max 400 characters');
export const emailSchema = z.string().email('Invalid email address');
export const passwordSchema = z
  .string()
  .min(8, 'Minimum 8 characters')
  .max(16, 'Maximum 16 characters')
  .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
  .regex(/[!@#$%^&*()\-_=+\[\]{};':"\\|,.<>/?]/, 'Must contain at least one special character');

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  address: addressSchema,
  password: passwordSchema,
});

export const createUserSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  address: addressSchema,
  password: passwordSchema,
  role: z.enum(['admin', 'user', 'store_owner']),
});

export const changePasswordSchema = z.object({
  newPassword: passwordSchema,
});

export const createStoreSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  address: addressSchema,
  ownerId: z.string().uuid('Invalid UUID').optional().or(z.literal('')),
});
