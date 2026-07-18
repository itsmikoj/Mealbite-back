import { createClient } from "@supabase/supabase-js";
import { env } from "@core/config/env";

export const supabase = createClient(env.supabase.url, env.supabase.serviceRoleKey, {
	auth: {
		autoRefreshToken: false,
		persistSession: false,
		detectSessionInUrl: false,
	},
});
