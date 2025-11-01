// Basic schema types for the sports center app

export interface User {
  id: number;
  username: string;
  createdAt: string;
  updatedAt: string;
}

export interface InsertUser {
  username: string;
  password: string;
}

export interface Sport {
  id: number;
  name: string;
  description?: string;
  monthlyFee: number;
  scheduleDays?: string;
  scheduleTime?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Student {
  id: number;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender?: "male" | "female" | "other" | "prefer-not-to-say";
  address?: string;
  emergencyContact?: string;
  guardianName?: string;
  medicalInfo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Registration {
  id: number;
  studentId: number;
  sportId: number;
  registrationDate: string;
  status: 'active' | 'inactive' | 'suspended';
  monthlyFee: number;
  createdAt: string;
  updatedAt: string;
}

// Zod schemas for validation
import { z } from "zod";

export const insertUserSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

export const insertStudentSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  dateOfBirth: z.string(),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
});

export const insertSportSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  monthlyFee: z.number().positive(),
  scheduleDays: z.string().optional(),
  scheduleTime: z.string().optional(),
  imageUrl: z.string().optional(),
});

export const studentRegistrationSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  address: z.string().optional(),
  gender: z.string().optional(),
  emergencyContact: z.string().optional(),
  startDate: z.string(),
  guardianName: z.string(),
  medicalInfo: z.string(),
  termsAccepted: z.boolean(),
  sportId: z.number().min(1, "Please select a sport"),
  membershipType: z.string().optional(),
  agreedToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions"
  }),
});

export type StudentRegistrationForm = z.infer<typeof studentRegistrationSchema>;

export const studentsInsertSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(8, "Phone number must be at least 8 characters"),
  dateOfBirth: z.string().optional(),
  gender: z.enum(["male", "female", "other", "prefer-not-to-say"]).optional(),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
  guardianName: z.string().optional(),
  medicalInfo: z.string().optional(),
});