import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();
const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(3000),
  MONGODB_URI: z.string().url().or(z.string().startsWith("mongodb://")).default("mongodb://localhost:27017/odtr"),
  JWT_SECRET: z.string().min(16, "JWT_SECRET should be at least 16 chars"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  CORS_ORIGIN: z.string().default("*"),
  STRIPE_SECRET_KEY: z.string().default("sk_test_demo"),
  LOG_LEVEL: z.string().default("info")
});
const _env = EnvSchema.safeParse(process.env);
if (!_env.success) { console.error("❌ Invalid env:", _env.error.flatten().fieldErrors); throw new Error("Invalid environment variables"); }
export const env = _env.data;
