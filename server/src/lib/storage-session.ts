import session from "express-session";
import { pool } from "@db";
import connectPgSimple from "connect-pg-simple";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);
const PostgresStore = connectPgSimple(session);

export function createSessionStore(useDatabase = true): session.Store {
  if (useDatabase) {
    return new PostgresStore({
      pool,
      tableName: "session", // Default is "session"
      createTableIfMissing: true
    });
  } else {
    return new MemoryStore({
      checkPeriod: 86400000 // prune expired entries every 24h
    });
  }
}

export function getSessionConfig(): session.SessionOptions {
  return {
    secret: process.env.SESSION_SECRET || "sports-center-session-secret",
    resave: false,
    saveUninitialized: false,
    store: createSessionStore(true), // Use database session store
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
      httpOnly: true
    }
  };
}