export interface AuthUser {
	id: string;
	email: string;
	role?: string | undefined;
}

export interface AuthSession {
	access_token: string;
	refresh_token: string;
	expires_in: number;
	token_type: string;
}

export interface AuthServiceInterface {
	signUp(email: string, password: string): Promise<{ user: AuthUser | null; error: Error | null }>;
	signIn(email: string, password: string): Promise<{ user: AuthUser | null; session: AuthSession | null; error: Error | null }>;
	signOut(token: string): Promise<{ error: Error | null }>;
	getUser(token: string): Promise<{ user: AuthUser | null; error: Error | null }>;
	refreshSession(refreshToken: string): Promise<{ session: AuthSession | null; error: Error | null }>;
}
