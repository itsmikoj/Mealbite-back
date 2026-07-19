import { z } from "zod";

export const generateMealPlanSchema = z.object({
	days: z.number().int().min(1, "El plan debe durar al menos 1 día").max(14, "El plan no puede superar los 14 días"),
	people: z.number().int().min(1, "Debe haber al menos 1 persona").optional(),
});

export type GenerateMealPlanInput = z.infer<typeof generateMealPlanSchema>;
