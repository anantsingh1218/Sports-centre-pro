import { db } from "./index";
import * as schema from "@shared/schema";

async function seed() {
  try {
    console.log("Seeding database...");

    // Seed sports data
    const sportsData = [
      {
        name: "Basketball",
        description: "Indoor basketball training and matches",
        scheduleDays: "Mon, Wed, Fri",
        scheduleTime: "4:00 PM - 6:00 PM",
        monthlyFee: 60,
        imageUrl:
          "https://images.unsplash.com/photo-1546519638-68e109acd27d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1490&q=80",
      },
      {
        name: "Swimming",
        description: "Swimming lessons and practice sessions",
        scheduleDays: "Tue, Thu",
        scheduleTime: "5:00 PM - 7:00 PM",
        monthlyFee: 3000,
        imageUrl:
          "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
      },
      {
        name: "Football",
        description: "Football training and matches",
        scheduleDays: "Mon, Wed, Sat",
        scheduleTime: "3:30 PM - 5:30 PM",
        monthlyFee: 55,
        imageUrl:
          "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
      },
      {
        name: "Tennis",
        description: "Tennis lessons and practice",
        scheduleDays: "Tue, Fri, Sun",
        scheduleTime: "4:00 PM - 6:00 PM",
        monthlyFee: 65,
        imageUrl:
          "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
      {
        name: "Volleyball",
        description: "Volleyball training and matches",
        scheduleDays: "Mon, Thu",
        scheduleTime: "5:00 PM - 7:00 PM",
        monthlyFee: 50,
        imageUrl:
          "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1507&q=80",
      },
      {
        name: "Badminton",
        description: "Badminton lessons and practice",
        scheduleDays: "Wed, Sat",
        scheduleTime: "3:00 PM - 5:00 PM",
        monthlyFee: 45,
        imageUrl:
          "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
      {
        name: "Table Tennis",
        description: "Table tennis lessons and practice sessions",
        scheduleDays: "Tue, Fri",
        scheduleTime: "4:30 PM - 6:30 PM",
        monthlyFee: 40,
        imageUrl:
          "https://images.unsplash.com/photo-1611251188346-ccc4c20460d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
      {
        name: "Athletics",
        description: "Track and field training",
        scheduleDays: "Mon, Wed, Fri",
        scheduleTime: "4:00 PM - 6:00 PM",
        monthlyFee: 55,
        imageUrl:
          "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
    ];

    // Check if sports already exist to avoid duplicates
    const existingSports = await db.query.sports.findMany();
    const existingSportNames = new Set(
      existingSports.map((sport) => sport.name),
    );

    // Filter out sports that already exist
    const newSportsData = sportsData.filter(
      (sport) => !existingSportNames.has(sport.name),
    );

    if (newSportsData.length > 0) {
      // Insert new sports
      const validatedSports = newSportsData.map((sport) =>
        schema.sportsInsertSchema.parse(sport),
      );
      await db.insert(schema.sports).values(validatedSports);
      console.log(`Inserted ${newSportsData.length} new sports`);
    } else {
      console.log("No new sports to insert");
    }

    // Seed demo user
    const existingUsers = await db.query.users.findMany({
      where: (users, { eq }) => eq(users.username, "admin"),
    });

    if (existingUsers.length === 0) {
      await db.insert(schema.users).values({
        username: "admin",
        password: "admin123", // In a real application, this should be hashed
      });
      console.log("Demo admin user created");
    }

    console.log("Seeding completed successfully");
  } catch (error) {
    console.error("Error during seeding:", error);
  }
}

seed();
