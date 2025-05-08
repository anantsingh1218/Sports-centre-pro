import { db } from "./index";
import { users, insertUserSchema, sports, students, registrations } from "@shared/schema";
import { eq } from "drizzle-orm";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function seed() {
  console.log("🌱 Starting database seeding...");
  
  // Create admin user if it doesn't exist
  const existingAdmin = await db.query.users.findFirst({
    where: eq(users.username, "admin")
  });
  
  if (!existingAdmin) {
    console.log("Creating admin user...");
    const adminUserData = {
      username: "admin",
      password: await hashPassword("password123")
    };
    
    const validateUser = insertUserSchema.safeParse(adminUserData);
    if (validateUser.success) {
      await db.insert(users).values(adminUserData);
      console.log("✅ Admin user created");
    } else {
      console.error("❌ Invalid admin user data:", validateUser.error);
    }
  } else {
    console.log("✅ Admin user already exists, skipping");
  }

  // Check for existing sports data
  const existingSports = await db.query.sports.findMany();
  if (existingSports.length === 0) {
    console.log("Creating sample sports...");
    // Create sample sports
    const sportsData = [
      {
        name: "Basketball",
        description: "Indoor basketball training program",
        scheduleDays: "Monday, Wednesday, Friday",
        scheduleTime: "4:00 PM - 6:00 PM",
        monthlyFee: 50,
        imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500&auto=format&fit=crop",
        createdAt: new Date()
      },
      {
        name: "Swimming",
        description: "Swimming lessons for all levels",
        scheduleDays: "Tuesday, Thursday, Saturday",
        scheduleTime: "3:00 PM - 5:00 PM",
        monthlyFee: 60,
        imageUrl: "https://images.unsplash.com/photo-1560090995-01632a28895b?w=500&auto=format&fit=crop",
        createdAt: new Date()
      },
      {
        name: "Soccer",
        description: "Soccer training and team practice",
        scheduleDays: "Monday, Thursday, Saturday",
        scheduleTime: "5:00 PM - 7:00 PM",
        monthlyFee: 45,
        imageUrl: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=500&auto=format&fit=crop",
        createdAt: new Date()
      }
    ];
    
    for (const sport of sportsData) {
      await db.insert(sports).values(sport);
    }
    
    console.log("✅ Sample sports created");
  } else {
    console.log(`✅ ${existingSports.length} sports already exist, skipping`);
  }
  
  console.log("✅ Seeding completed successfully");
}

seed()
  .catch(e => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });