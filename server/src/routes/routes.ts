import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import * as storage from "./storage";
import * as schema from "@shared/schema";
import { setupAuth } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  setupAuth(app);
  
  // API Routes
  const apiPrefix = "/api";

  // Payment Status Update
  app.patch(`${apiPrefix}/registrations/:id/payment-status`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid registration ID" });
      }

      const { status } = req.body;
      if (!status || !['paid', 'pending', 'unpaid'].includes(status)) {
        return res.status(400).json({ error: "Invalid payment status" });
      }

      const updatedRegistration = await storage.updatePaymentStatus(id, status);
      return res.json(updatedRegistration);
    } catch (error) {
      console.error("Error updating payment status:", error);
      return res.status(500).json({ error: "Failed to update payment status" });
    }
  });

  // Attendance API
  app.get(`${apiPrefix}/attendance`, async (req, res) => {
    try {
      const attendance = await storage.getAllAttendance();
      return res.json(attendance);
    } catch (error) {
      console.error("Error getting attendance:", error);
      return res.status(500).json({ error: "Failed to get attendance" });
    }
  });

  app.get(`${apiPrefix}/attendance/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid attendance ID" });
      }
      
      const attendance = await storage.getAttendanceById(id);
      if (!attendance) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      return res.json(attendance);
    } catch (error) {
      console.error("Error getting attendance:", error);
      return res.status(500).json({ error: "Failed to get attendance" });
    }
  });

  app.get(`${apiPrefix}/attendance/student/:studentId`, async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      if (isNaN(studentId)) {
        return res.status(400).json({ error: "Invalid student ID" });
      }
      
      const attendance = await storage.getAttendanceByStudentId(studentId);
      return res.json(attendance);
    } catch (error) {
      console.error("Error getting student attendance:", error);
      return res.status(500).json({ error: "Failed to get student attendance" });
    }
  });

  app.get(`${apiPrefix}/attendance/sport/:sportId`, async (req, res) => {
    try {
      const sportId = parseInt(req.params.sportId);
      if (isNaN(sportId)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }
      
      const attendance = await storage.getAttendanceBySportId(sportId);
      return res.json(attendance);
    } catch (error) {
      console.error("Error getting sport attendance:", error);
      return res.status(500).json({ error: "Failed to get sport attendance" });
    }
  });

  app.get(`${apiPrefix}/attendance/sport/:sportId/students`, async (req, res) => {
    try {
      const sportId = parseInt(req.params.sportId);
      if (isNaN(sportId)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }
      
      const students = await storage.getStudentsForAttendance(sportId);
      return res.json(students);
    } catch (error) {
      console.error("Error getting students for attendance:", error);
      return res.status(500).json({ error: "Failed to get students for attendance" });
    }
  });

  app.post(`${apiPrefix}/attendance`, async (req, res) => {
    try {
      const validatedData = schema.attendanceInsertSchema.parse(req.body);
      const newAttendance = await storage.createAttendance(validatedData);
      return res.status(201).json(newAttendance);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error creating attendance:", error);
      return res.status(500).json({ error: "Failed to create attendance" });
    }
  });

  app.put(`${apiPrefix}/attendance/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid attendance ID" });
      }
      
      const attendance = await storage.getAttendanceById(id);
      if (!attendance) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      const validatedData = schema.attendanceInsertSchema.partial().parse(req.body);
      const updatedAttendance = await storage.updateAttendance(id, validatedData);
      return res.json(updatedAttendance);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error updating attendance:", error);
      return res.status(500).json({ error: "Failed to update attendance" });
    }
  });

  app.delete(`${apiPrefix}/attendance/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid attendance ID" });
      }
      
      const attendance = await storage.getAttendanceById(id);
      if (!attendance) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      await storage.deleteAttendance(id);
      return res.status(204).end();
    } catch (error) {
      console.error("Error deleting attendance:", error);
      return res.status(500).json({ error: "Failed to delete attendance" });
    }
  });

  // Students
  app.get(`${apiPrefix}/students`, async (req, res) => {
    try {
      const students = await storage.getAllStudents();
      return res.json(students);
    } catch (error) {
      console.error("Error getting students:", error);
      return res.status(500).json({ error: "Failed to get students" });
    }
  });

  app.get(`${apiPrefix}/students/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid student ID" });
      }

      const student = await storage.getStudentById(id);
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }

      return res.json(student);
    } catch (error) {
      console.error("Error getting student:", error);
      return res.status(500).json({ error: "Failed to get student" });
    }
  });

  app.post(`${apiPrefix}/students`, async (req, res) => {
    try {
      const validatedData = schema.studentsInsertSchema.parse(req.body);
      const newStudent = await storage.createStudent(validatedData);
      return res.status(201).json(newStudent);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error creating student:", error);
      return res.status(500).json({ error: "Failed to create student" });
    }
  });

  app.put(`${apiPrefix}/students/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid student ID" });
      }

      const student = await storage.getStudentById(id);
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }

      const validatedData = schema.studentsInsertSchema.partial().parse(req.body);
      const updatedStudent = await storage.updateStudent(id, validatedData);
      return res.json(updatedStudent);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error updating student:", error);
      return res.status(500).json({ error: "Failed to update student" });
    }
  });

  app.delete(`${apiPrefix}/students/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid student ID" });
      }

      const student = await storage.getStudentById(id);
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }

      await storage.deleteStudent(id);
      return res.status(204).end();
    } catch (error) {
      console.error("Error deleting student:", error);
      return res.status(500).json({ error: "Failed to delete student" });
    }
  });

  // Sports
  app.get(`${apiPrefix}/sports`, async (req, res) => {
    try {
      const sports = await storage.getAllSports();
      return res.json(sports);
    } catch (error) {
      console.error("Error getting sports:", error);
      return res.status(500).json({ error: "Failed to get sports" });
    }
  });

  app.get(`${apiPrefix}/sports/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }

      const sport = await storage.getSportById(id);
      if (!sport) {
        return res.status(404).json({ error: "Sport not found" });
      }

      return res.json(sport);
    } catch (error) {
      console.error("Error getting sport:", error);
      return res.status(500).json({ error: "Failed to get sport" });
    }
  });

  app.post(`${apiPrefix}/sports`, async (req, res) => {
    try {
      const validatedData = schema.sportsInsertSchema.parse(req.body);
      const newSport = await storage.createSport(validatedData);
      return res.status(201).json(newSport);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error creating sport:", error);
      return res.status(500).json({ error: "Failed to create sport" });
    }
  });

  app.put(`${apiPrefix}/sports/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }

      const sport = await storage.getSportById(id);
      if (!sport) {
        return res.status(404).json({ error: "Sport not found" });
      }

      const validatedData = schema.sportsInsertSchema.partial().parse(req.body);
      const updatedSport = await storage.updateSport(id, validatedData);
      return res.json(updatedSport);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error updating sport:", error);
      return res.status(500).json({ error: "Failed to update sport" });
    }
  });

  app.delete(`${apiPrefix}/sports/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }

      const sport = await storage.getSportById(id);
      if (!sport) {
        return res.status(404).json({ error: "Sport not found" });
      }

      await storage.deleteSport(id);
      return res.status(204).end();
    } catch (error) {
      console.error("Error deleting sport:", error);
      return res.status(500).json({ error: "Failed to delete sport" });
    }
  });

  // Registrations
  app.get(`${apiPrefix}/registrations`, async (req, res) => {
    try {
      const { month, sportId } = req.query;
      
      let registrations;
      if (month || sportId) {
        registrations = await storage.getFilteredRegistrations(
          month as string, 
          sportId ? parseInt(sportId as string) : undefined
        );
      } else {
        registrations = await storage.getAllRegistrations();
      }
      
      return res.json(registrations);
    } catch (error) {
      console.error("Error getting registrations:", error);
      return res.status(500).json({ error: "Failed to get registrations" });
    }
  });

  app.get(`${apiPrefix}/registrations/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid registration ID" });
      }

      const registration = await storage.getRegistrationById(id);
      if (!registration) {
        return res.status(404).json({ error: "Registration not found" });
      }

      return res.json(registration);
    } catch (error) {
      console.error("Error getting registration:", error);
      return res.status(500).json({ error: "Failed to get registration" });
    }
  });

  app.get(`${apiPrefix}/registrations/student/:studentId`, async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      if (isNaN(studentId)) {
        return res.status(400).json({ error: "Invalid student ID" });
      }

      const registrations = await storage.getRegistrationsByStudentId(studentId);
      return res.json(registrations);
    } catch (error) {
      console.error("Error getting student registrations:", error);
      return res.status(500).json({ error: "Failed to get student registrations" });
    }
  });

  app.get(`${apiPrefix}/registrations/sport/:sportId`, async (req, res) => {
    try {
      const sportId = parseInt(req.params.sportId);
      if (isNaN(sportId)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }

      const registrations = await storage.getRegistrationsBySportId(sportId);
      return res.json(registrations);
    } catch (error) {
      console.error("Error getting sport registrations:", error);
      return res.status(500).json({ error: "Failed to get sport registrations" });
    }
  });

  app.post(`${apiPrefix}/registrations`, async (req, res) => {
    try {
      const validatedData = schema.registrationsInsertSchema.parse(req.body);
      const newRegistration = await storage.createRegistration(validatedData);
      return res.status(201).json(newRegistration);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error creating registration:", error);
      return res.status(500).json({ error: "Failed to create registration" });
    }
  });

  app.put(`${apiPrefix}/registrations/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid registration ID" });
      }

      const registration = await storage.getRegistrationById(id);
      if (!registration) {
        return res.status(404).json({ error: "Registration not found" });
      }

      const validatedData = schema.registrationsInsertSchema.partial().parse(req.body);
      const updatedRegistration = await storage.updateRegistration(id, validatedData);
      return res.json(updatedRegistration);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error updating registration:", error);
      return res.status(500).json({ error: "Failed to update registration" });
    }
  });

  app.delete(`${apiPrefix}/registrations/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid registration ID" });
      }

      const registration = await storage.getRegistrationById(id);
      if (!registration) {
        return res.status(404).json({ error: "Registration not found" });
      }

      await storage.deleteRegistration(id);
      return res.status(204).end();
    } catch (error) {
      console.error("Error deleting registration:", error);
      return res.status(500).json({ error: "Failed to delete registration" });
    }
  });

  // Register student and create registration in one go
  app.post(`${apiPrefix}/register-student`, async (req, res) => {
    try {
      const { 
        firstName, lastName, email, phone, dateOfBirth, gender, 
        sportId, membershipType, startDate, guardianName, 
        medicalInfo, termsAccepted 
      } = schema.studentRegistrationSchema.parse(req.body);

      // Check if email already exists
      const existingStudent = await storage.getStudentByEmail(email);
      
      let studentId;
      if (existingStudent) {
        studentId = existingStudent.id;
      } else {
        // Create new student
        const newStudent = await storage.createStudent({
          firstName, 
          lastName, 
          email, 
          phone,
          dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
          gender,
          guardianName,
          medicalInfo
        });
        studentId = newStudent.id;
      }

      // Create registration
      const registration = await storage.createRegistration({
        studentId,
        sportId,
        membershipType,
        startDate: new Date(startDate),
        paymentStatus: "pending",
        termsAccepted
      });

      return res.status(201).json({
        message: "Student registered successfully",
        registration
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      console.error("Error registering student:", error);
      return res.status(500).json({ error: "Failed to register student" });
    }
  });

  // Dashboard Stats
  app.get(`${apiPrefix}/dashboard/stats`, async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      return res.json(stats);
    } catch (error) {
      console.error("Error getting dashboard stats:", error);
      return res.status(500).json({ error: "Failed to get dashboard stats" });
    }
  });

  app.get(`${apiPrefix}/dashboard/students-per-sport`, async (req, res) => {
    try {
      const data = await storage.getStudentsPerSport();
      return res.json(data);
    } catch (error) {
      console.error("Error getting students per sport:", error);
      return res.status(500).json({ error: "Failed to get students per sport" });
    }
  });
  
  // Attendance API Routes
  app.get(`${apiPrefix}/attendance`, async (req, res) => {
    try {
      const attendanceRecords = await storage.getAllAttendance();
      return res.json(attendanceRecords);
    } catch (error) {
      console.error("Error getting attendance records:", error);
      return res.status(500).json({ error: "Failed to get attendance records" });
    }
  });
  
  // Get students for attendance by sport
  app.get(`${apiPrefix}/attendance/students/:sportId`, async (req, res) => {
    try {
      const sportId = parseInt(req.params.sportId);
      if (isNaN(sportId)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }
      
      const students = await storage.getStudentsForAttendance(sportId);
      return res.json(students);
    } catch (error) {
      console.error("Error getting students for attendance:", error);
      return res.status(500).json({ error: "Failed to get students for attendance" });
    }
  });
  
  app.get(`${apiPrefix}/attendance/student/:studentId`, async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      if (isNaN(studentId)) {
        return res.status(400).json({ error: "Invalid student ID" });
      }
      
      const attendanceRecords = await storage.getAttendanceByStudentId(studentId);
      return res.json(attendanceRecords);
    } catch (error) {
      console.error("Error getting student attendance records:", error);
      return res.status(500).json({ error: "Failed to get student attendance records" });
    }
  });
  
  app.get(`${apiPrefix}/attendance/sport/:sportId`, async (req, res) => {
    try {
      const sportId = parseInt(req.params.sportId);
      if (isNaN(sportId)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }
      
      const attendanceRecords = await storage.getAttendanceBySportId(sportId);
      return res.json(attendanceRecords);
    } catch (error) {
      console.error("Error getting sport attendance records:", error);
      return res.status(500).json({ error: "Failed to get sport attendance records" });
    }
  });
  
  app.get(`${apiPrefix}/attendance/sport/:sportId/date-range`, async (req, res) => {
    try {
      const sportId = parseInt(req.params.sportId);
      if (isNaN(sportId)) {
        return res.status(400).json({ error: "Invalid sport ID" });
      }
      
      const { startDate, endDate } = req.query;
      if (!startDate || !endDate) {
        return res.status(400).json({ error: "Start date and end date are required" });
      }
      
      const attendanceRecords = await storage.getAttendanceByDateRange(
        sportId,
        new Date(startDate as string),
        new Date(endDate as string)
      );
      
      return res.json(attendanceRecords);
    } catch (error) {
      console.error("Error getting attendance records by date range:", error);
      return res.status(500).json({ error: "Failed to get attendance records by date range" });
    }
  });
  
  app.get(`${apiPrefix}/attendance/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid attendance ID" });
      }
      
      const attendance = await storage.getAttendanceById(id);
      if (!attendance) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      return res.json(attendance);
    } catch (error) {
      console.error("Error getting attendance record:", error);
      return res.status(500).json({ error: "Failed to get attendance record" });
    }
  });
  
  app.post(`${apiPrefix}/attendance`, async (req, res) => {
    try {
      // Log the incoming request body for debugging
      console.log("Attendance request body:", JSON.stringify(req.body, null, 2));
      
      // Define a simpler schema for our attendance API endpoint
      const attendanceApiSchema = z.object({
        studentId: z.number(),
        sportId: z.number(),
        status: z.enum(['present', 'absent', 'late', 'excused']),
        notes: z.string().optional().nullable()
      });
      
      // Try to transform and validate the input data
      let validatedData;
      try {
        validatedData = attendanceApiSchema.parse({
          studentId: Number(req.body.studentId),
          sportId: Number(req.body.sportId),
          status: req.body.status,
          notes: req.body.notes || null
        });
        console.log("Validated data:", validatedData);
      } catch (validationError) {
        console.error("Validation error details:", JSON.stringify(validationError, null, 2));
        return res.status(400).json({ 
          error: "Validation failed", 
          details: validationError instanceof z.ZodError ? validationError.errors : "Unknown validation error" 
        });
      }
      
      // Create the attendance record with our validated data
      const attendance = await storage.createAttendance({
        studentId: validatedData.studentId,
        sportId: validatedData.sportId,
        date: new Date(), // Use current date as default
        status: validatedData.status,
        notes: validatedData.notes
      });
      
      console.log("Attendance record created:", attendance);
      return res.status(201).json(attendance);
    } catch (error) {
      console.error("Error creating attendance record:", error);
      return res.status(500).json({ error: "Failed to create attendance record" });
    }
  });
  
  app.put(`${apiPrefix}/attendance/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid attendance ID" });
      }
      
      const attendance = await storage.getAttendanceById(id);
      if (!attendance) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      console.log("Update attendance request body:", JSON.stringify(req.body, null, 2));
      
      // Define update schema
      const updateSchema = z.object({
        status: z.enum(['present', 'absent', 'late', 'excused']).optional(),
        notes: z.string().optional().nullable()
      });
      
      let validatedData;
      try {
        validatedData = updateSchema.parse(req.body);
        console.log("Validated update data:", validatedData);
      } catch (validationError) {
        console.error("Update validation error:", JSON.stringify(validationError, null, 2));
        return res.status(400).json({ 
          error: "Validation failed", 
          details: validationError instanceof z.ZodError ? validationError.errors : "Unknown validation error" 
        });
      }
      
      const updatedAttendance = await storage.updateAttendance(id, validatedData);
      console.log("Updated attendance:", updatedAttendance);
      return res.json(updatedAttendance);
    } catch (error) {
      console.error("Error updating attendance record:", error);
      return res.status(500).json({ error: "Failed to update attendance record" });
    }
  });
  
  app.delete(`${apiPrefix}/attendance/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid attendance ID" });
      }
      
      const attendance = await storage.getAttendanceById(id);
      if (!attendance) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      await storage.deleteAttendance(id);
      return res.status(204).end();
    } catch (error) {
      console.error("Error deleting attendance record:", error);
      return res.status(500).json({ error: "Failed to delete attendance record" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
