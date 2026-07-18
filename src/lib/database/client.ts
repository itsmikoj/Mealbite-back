import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";
import { env } from "@core/config/env";

const adapter = new PrismaPg({ connectionString: env.database.url, ssl: { rejectUnauthorized: false } });

export const prisma = new PrismaClient({ adapter });
