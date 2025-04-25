import { db } from "@db";
import * as schema from "@shared/schema";
import { eq, and, desc, sql, count } from "drizzle-orm";

// Students
export async function getAllStudents() {
  return await db.query.students.findMany({
    orderBy: (students) => desc(students.createdAt),
  });
}

export async function getStudentById(id: number) {
  return await db.query.students.findFirst({
    where: (students) => eq(students.id, id),
  });
}

export async function getStudentByEmail(email: string) {
  return await db.query.students.findFirst({
    where: (students) => eq(students.email, email),
  });
}

export async function createStudent(student: schema.StudentInsert) {
  const [newStudent] = await db.insert(schema.students).values(student).returning();
  return newStudent;
}

export async function updateStudent(id: number, student: Partial<schema.StudentInsert>) {
  const [updatedStudent] = await db
    .update(schema.students)
    .set(student)
    .where(eq(schema.students.id, id))
    .returning();
  return updatedStudent;
}

export async function deleteStudent(id: number) {
  await db.delete(schema.students).where(eq(schema.students.id, id));
}

// Sports
export async function getAllSports() {
  return await db.query.sports.findMany({
    orderBy: (sports) => sports.name,
  });
}

export async function getSportById(id: number) {
  return await db.query.sports.findFirst({
    where: (sports) => eq(sports.id, id),
  });
}

export async function createSport(sport: schema.SportInsert) {
  const [newSport] = await db.insert(schema.sports).values(sport).returning();
  return newSport;
}

export async function updateSport(id: number, sport: Partial<schema.SportInsert>) {
  const [updatedSport] = await db
    .update(schema.sports)
    .set(sport)
    .where(eq(schema.sports.id, id))
    .returning();
  return updatedSport;
}

export async function deleteSport(id: number) {
  await db.delete(schema.sports).where(eq(schema.sports.id, id));
}

// Registrations
export async function getAllRegistrations() {
  return await db.query.registrations.findMany({
    orderBy: (registrations) => desc(registrations.createdAt),
    with: {
      student: true,
      sport: true,
    },
  });
}

export async function getRegistrationById(id: number) {
  return await db.query.registrations.findFirst({
    where: (registrations) => eq(registrations.id, id),
    with: {
      student: true,
      sport: true,
    },
  });
}

export async function getRegistrationsByStudentId(studentId: number) {
  return await db.query.registrations.findMany({
    where: (registrations) => eq(registrations.studentId, studentId),
    with: {
      sport: true,
    },
  });
}

export async function getRegistrationsBySportId(sportId: number) {
  return await db.query.registrations.findMany({
    where: (registrations) => eq(registrations.sportId, sportId),
    with: {
      student: true,
    },
  });
}

export async function createRegistration(registration: schema.RegistrationInsert) {
  const [newRegistration] = await db.insert(schema.registrations).values(registration).returning();
  return newRegistration;
}

export async function updateRegistration(id: number, registration: Partial<schema.RegistrationInsert>) {
  const [updatedRegistration] = await db
    .update(schema.registrations)
    .set(registration)
    .where(eq(schema.registrations.id, id))
    .returning();
  return updatedRegistration;
}

export async function deleteRegistration(id: number) {
  await db.delete(schema.registrations).where(eq(schema.registrations.id, id));
}

// Dashboard Stats
export async function getDashboardStats() {
  const totalStudents = await db
    .select({ count: count() })
    .from(schema.students)
    .then((result) => result[0]?.count || 0);

  const activeSports = await db
    .select({ count: count() })
    .from(schema.sports)
    .then((result) => result[0]?.count || 0);

  const monthlyRevenue = await db
    .select({
      revenue: sql<number>`SUM(${schema.sports.monthlyFee})`,
    })
    .from(schema.registrations)
    .innerJoin(schema.sports, eq(schema.registrations.sportId, schema.sports.id))
    .where(eq(schema.registrations.paymentStatus, "paid"))
    .then((result) => result[0]?.revenue || 0);

  const newRegistrations = await db
    .select({ count: count() })
    .from(schema.registrations)
    .where(
      sql`${schema.registrations.createdAt} > NOW() - INTERVAL '30 days'`
    )
    .then((result) => result[0]?.count || 0);

  return {
    totalStudents,
    activeSports,
    monthlyRevenue,
    newRegistrations,
  };
}

export async function getStudentsPerSport() {
  return await db
    .select({
      sportId: schema.sports.id,
      sportName: schema.sports.name,
      count: count(schema.registrations.id),
    })
    .from(schema.sports)
    .leftJoin(
      schema.registrations,
      eq(schema.sports.id, schema.registrations.sportId)
    )
    .groupBy(schema.sports.id, schema.sports.name)
    .orderBy(schema.sports.name);
}

// Filter Registrations
export async function getFilteredRegistrations(month?: string, sportId?: number) {
  let query = db.query.registrations.findMany({
    with: {
      student: true,
      sport: true,
    },
    orderBy: (registrations) => desc(registrations.createdAt),
  });

  if (month && month !== 'all') {
    const monthNumber = new Date(Date.parse(`${month} 1, 2000`)).getMonth() + 1;
    query = db.query.registrations.findMany({
      where: sql`EXTRACT(MONTH FROM ${schema.registrations.createdAt}) = ${monthNumber}`,
      with: {
        student: true,
        sport: true,
      },
      orderBy: (registrations) => desc(registrations.createdAt),
    });
  }

  if (sportId && sportId !== 0) {
    query = db.query.registrations.findMany({
      where: (registrations) => eq(registrations.sportId, sportId),
      with: {
        student: true,
        sport: true,
      },
      orderBy: (registrations) => desc(registrations.createdAt),
    });
  }

  if (month && month !== 'all' && sportId && sportId !== 0) {
    const monthNumber = new Date(Date.parse(`${month} 1, 2000`)).getMonth() + 1;
    query = db.query.registrations.findMany({
      where: and(
        sql`EXTRACT(MONTH FROM ${schema.registrations.createdAt}) = ${monthNumber}`,
        eq(schema.registrations.sportId, sportId)
      ),
      with: {
        student: true,
        sport: true,
      },
      orderBy: (registrations) => desc(registrations.createdAt),
    });
  }

  return await query;
}
