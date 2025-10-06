import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  // Add this section:
  trustedOrigins: [
    "http://localhost:3000",
    "http://localhost:3001", 
    // Add your production URL when deploying
    // "https://yourdomain.com"
  ],
  // Optional but recommended:
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET || "your-secret-key-change-in-production",
});