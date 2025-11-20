import { Pool, neonConfig } from '@neondatabase/serverless';
import * as schema from "../models/schema";

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle({ client: pool, schema });