import { pgTable, serial, text, integer, timestamp, real, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import { z } from "zod";

// Enums
export const genderEnum = pgEnum('gender', ['male', 'female', 'other', 'prefer-not-to-say']);
export const membershipTypeEnum = pgEnum('membership_type', ['standard', 'premium', 'elite']);
export const paymentStatusEnum = pgEnum('payment_status', ['paid', 'pending', 'unpaid']);
export const attendanceStatusEnum = pgEnum('attendance_status', ['present', 'absent', 'late', 'excused']);

// Users
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Sports
export const sports = pgTable("sports", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
  scheduleDays: text("schedule_days"),
  scheduleTime: text("schedule_time"),
  monthlyFee: real("monthly_fee").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Students
export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone").notNull(),
  dateOfBirth: timestamp("date_of_birth"),
  gender: genderEnum("gender"),
  guardianName: text("guardian_name"),
  medicalInfo: text("medical_info"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Registrations
export const registrations = pgTable("registrations", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull().references(() => students.id),
  sportId: integer("sport_id").notNull().references(() => sports.id),
  membershipType: membershipTypeEnum("membership_type").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  paymentStatus: paymentStatusEnum("payment_status").default("unpaid").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  termsAccepted: boolean("terms_accepted").default(false).notNull(),
});

// Attendance
export const attendance = pgTable("attendance", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull().references(() => students.id),
  sportId: integer("sport_id").notNull().references(() => sports.id),
  date: timestamp("date").notNull().defaultNow(),
  status: attendanceStatusEnum("status").default("present").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const sportsRelations = relations(sports, ({ many }) => ({
  registrations: many(registrations),
  attendance: many(attendance),
}));

export const studentsRelations = relations(students, ({ many }) => ({
  registrations: many(registrations),
  attendance: many(attendance),
}));

export const registrationsRelations = relations(registrations, ({ one }) => ({
  student: one(students, {
    fields: [registrations.studentId],
    references: [students.id],
  }),
  sport: one(sports, {
    fields: [registrations.sportId],
    references: [sports.id],
  }),
}));

export const attendanceRelations = relations(attendance, ({ one }) => ({
  student: one(students, {
    fields: [attendance.studentId],
    references: [students.id],
  }),
  sport: one(sports, {
    fields: [attendance.sportId],
    references: [sports.id],
  }),
}));

// Validation Schemas
export const insertUserSchema = createInsertSchema(users);
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const sportsInsertSchema = createInsertSchema(sports, {
  name: (schema) => schema.min(2, "Sport name must be at least 2 characters"),
  monthlyFee: (schema) => schema.min(0, "Fee cannot be negative"),
});
export type SportInsert = z.infer<typeof sportsInsertSchema>;
export type Sport = typeof sports.$inferSelect;

export const studentsInsertSchema = createInsertSchema(students, {
  firstName: (schema) => schema.min(2, "First name must be at least 2 characters"),
  lastName: (schema) => schema.min(2, "Last name must be at least 2 characters"),
  email: (schema) => schema.email("Must provide a valid email"),
  phone: (schema) => schema.min(8, "Phone number must be at least 8 characters"),
});
export type StudentInsert = z.infer<typeof studentsInsertSchema>;
export type Student = typeof students.$inferSelect;

export const registrationsInsertSchema = createInsertSchema(registrations, {
  studentId: (schema) => schema.positive("Student ID must be positive"),
  sportId: (schema) => schema.positive("Sport ID must be positive"),
  termsAccepted: (schema) => schema.refine(val => val === true, {
    message: "You must accept the terms and conditions"
  }),
});
export type RegistrationInsert = z.infer<typeof registrationsInsertSchema>;
export type Registration = typeof registrations.$inferSelect;

export const attendanceInsertSchema = createInsertSchema(attendance, {
  studentId: (schema) => schema.positive("Student ID must be positive"),
  sportId: (schema) => schema.positive("Sport ID must be positive"),
});
export type AttendanceInsert = z.infer<typeof attendanceInsertSchema>;
export type Attendance = typeof attendance.$inferSelect;

// Custom schemas for forms
export const studentRegistrationSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Must provide a valid email"),
  phone: z.string().min(8, "Phone number must be at least 8 characters"),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['male', 'female', 'other', 'prefer-not-to-say']).optional(),
  sportId: z.number().positive("Please select a sport"),
  membershipType: z.enum(['standard', 'premium', 'elite']),
  startDate: z.string(),
  guardianName: z.string().optional(),
  medicalInfo: z.string().optional(),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions"
  }),
});

export type StudentRegistrationForm = z.infer<typeof studentRegistrationSchema>;
