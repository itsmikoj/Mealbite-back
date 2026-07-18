import { supabase } from "@lib/supabase/client";
import { AuthServiceInterface, AuthUser, AuthSession } from "../auth.interface";

export class SupabaseAuthProvider implements AuthServiceInterface {
	async signUp(email: string, password: string): Promise<{ user: AuthUser | null; error: Error | null }> {
		try {
			const { data, error } = await supabase.auth.admin.createUser({
				email,
				password,
				email_confirm: true,
			});

			if (error) throw error;

			return {
				user: data.user
					? {
							id: data.user.id,
							email: data.user.email!,
							role: data.user.role,
						}
					: null,
				error: null,
			};
		} catch (error) {
			return { user: null, error: error as Error };
		}
	}

	async signIn(email: string, password: string): Promise<{ user: AuthUser | null; session: AuthSession | null; error: Error | null }> {
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email,
				password,
			});

			if (error) throw error;

			return {
				user: data.user
					? {
							id: data.user.id,
							email: data.user.email!,
							role: data.user.role,
						}
					: null,
				session: data.session
					? {
							access_token: data.session.access_token,
							refresh_token: data.session.refresh_token,
							expires_in: data.session.expires_in,
							token_type: data.session.token_type,
						}
					: null,
				error: null,
			};
		} catch (error) {
			return { user: null, session: null, error: error as Error };
		}
	}

	async signOut(_token: string): Promise<{ error: Error | null }> {
		try {
			const { error } = await supabase.auth.admin.signOut(_token);
			if (error) throw error;
			return { error: null };
		} catch (error) {
			return { error: error as Error };
		}
	}

	async getUser(token: string): Promise<{ user: AuthUser | null; error: Error | null }> {
		try {
			const {
				data: { user },
				error,
			} = await supabase.auth.getUser(token);

			if (error) throw error;

			return {
				user: user
					? {
							id: user.id,
							email: user.email!,
							role: user.role,
						}
					: null,
				error: null,
			};
		} catch (error) {
			return { user: null, error: error as Error };
		}
	}

	async refreshSession(refreshToken: string): Promise<{ session: AuthSession | null; error: Error | null }> {
		try {
			const { data, error } = await supabase.auth.refreshSession({
				refresh_token: refreshToken,
			});

			if (error) throw error;

			return {
				session: data.session
					? {
							access_token: data.session.access_token,
							refresh_token: data.session.refresh_token,
							expires_in: data.session.expires_in,
							token_type: data.session.token_type,
						}
					: null,
				error: null,
			};
		} catch (error) {
			return { session: null, error: error as Error };
		}
	}
}
