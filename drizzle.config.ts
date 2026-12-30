import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/supabase/schema.ts",
  out: "./drizzle",
});
