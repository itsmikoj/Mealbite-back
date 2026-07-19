export const AI_MODEL = "gpt-4.1-nano-2025-04-14";

export const RATE_LIMIT = {
	general: {
		windowMs: 15 * 60 * 1000,
		max: 100,
	},
	auth: {
		windowMs: 15 * 60 * 1000,
		max: 10,
	},
} as const;

export const PAGINATION = {
	defaultPage: 1,
	defaultLimit: 20,
	maxLimit: 100,
} as const;

export const STORAGE_BUCKETS = {
	recipes: "recipes",
	profiles: "profiles",
} as const;
