import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import path from 'path';
import dotenv from 'dotenv';

// Load env variables from root
dotenv.config({ path: path.resolve(__dirname, '..', '..', '..', '.env') });

const getPrismaClient = () => {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
};

export const db = getPrismaClient();
