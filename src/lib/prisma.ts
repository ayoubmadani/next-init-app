import { PrismaClient } from "@prisma/client";
import path from "path";

declare global {
  var prisma: PrismaClient | undefined;
}

// رابط قاعدة البيانات
const dbFile = path.join(process.cwd(), "prisma", "dev.db");

export const prisma =
  global.prisma ??
  new PrismaClient({
    adapter: {
      provider: "sqlite",
      file: dbFile, // ✅ الطريقة الجديدة في Prisma 7 لـ SQLite
    },
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;
