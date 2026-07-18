import { z } from "zod";
import { ValidationError } from "@core/http/errors";
import dotenv from "dotenv";

dotenv.config();

const schema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().default(3000),
    DATABASE_URL: z.string().min(1),
    OPENAI_API_KEY: z.string().min(1),
    SUPABASE_URL: z.string().min(1),
    SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
    // GOOGLE_API_KEY: z.string().optional(),
    // GOOGLE_SEARCH_ENGINE_ID: z.string().optional(),
});

function parseEnv() {
    const result = schema.safeParse(process.env);

    if (!result.success) {
        const issues = result.error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("\n");
        throw new ValidationError(`Invalid environment variables:\n${issues}`);
    }

    return result.data;
}

const parsed = parseEnv();

export const env = {
    nodeEnv: parsed.NODE_ENV,
    port: parsed.PORT,
    database: { url: parsed.DATABASE_URL },
    openai: { apiKey: parsed.OPENAI_API_KEY },
    supabase: {
        url: parsed.SUPABASE_URL,
        serviceRoleKey: parsed.SUPABASE_SERVICE_ROLE_KEY,
    },
    // googleSearch: {
    //     apiKey: parsed.GOOGLE_API_KEY,
    //     searchEngineId: parsed.GOOGLE_SEARCH_ENGINE_ID,
    // },
} as const;
