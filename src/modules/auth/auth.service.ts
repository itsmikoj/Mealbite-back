import { ProfileRepository } from "@lib/database/repositories/profile.repository";
import { authService } from "@lib/auth";
import { UnauthorizedError } from "@core/http/errors";

const profileRepository = new ProfileRepository();

export class AuthService {
	public static async login(email: string, password: string) {
		const { user, session, error } = await authService.signIn(email, password);

		if (error || !user) {
			throw new UnauthorizedError("Invalid email or password");
		}

		const profile = await profileRepository.findById(user.id);

		return {
			user: profile,
			session,
		};
	}

	public static async register(email: string, password: string, name: string, last_name: string) {
		const { user, error } = await authService.signUp(email, password);

		if (error || !user) {
			throw new Error(error?.message || "Failed to create user");
		}

		const profile = await profileRepository.create({
			id: user.id,
			full_name: `${name} ${last_name}`,
		});

		const { session, error: sessionError } = await authService.signIn(email, password);

		if (sessionError || !session) {
			throw new Error(sessionError?.message || "Failed to create session");
		}

		return {
			user: profile,
			session,
		};
	}
}
