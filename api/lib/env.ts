import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === "production") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

export const env = {
  appId: required("APP_ID"),
  appSecret: required("APP_SECRET"),
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: required("DATABASE_URL"),
  supabaseUrl: required("SUPABASE_URL"),
  supabaseAnonKey: required("SUPABASE_ANON_KEY"),
  supabaseServiceRoleKey: required("SUPABASE_SERVICE_ROLE_KEY"),
  ownerUnionId: process.env.OWNER_UNION_ID ?? "",
  appOrigin: process.env.APP_ORIGIN ?? "",
  upstashRedisUrl: process.env.UPSTASH_REDIS_REST_URL ?? "",
  upstashRedisToken: process.env.UPSTASH_REDIS_REST_TOKEN ?? "",
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  leadNotificationEmail: process.env.LEAD_NOTIFICATION_EMAIL ?? "mcdavidson2000@gmail.com",
  resendFromEmail: process.env.RESEND_FROM_EMAIL ?? "Mcdavidson Website <onboarding@resend.dev>",
};
