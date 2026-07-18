import { AuthServiceInterface } from "./auth.interface";
import { SupabaseAuthProvider } from "./providers/supabase-auth.provider";

export const authService: AuthServiceInterface = new SupabaseAuthProvider();

export type { AuthServiceInterface, AuthUser, AuthSession } from "./auth.interface";
