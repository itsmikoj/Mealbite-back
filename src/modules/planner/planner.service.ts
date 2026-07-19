import { aiService } from "@lib/ai";
import { GenerateMealPlanInput } from "./planner.schema";
import { Profile } from "@lib/database/repositories/profile.repository";


const ingredients: string[] = []; // TODO: Fetch ingredients from the user's pantry or input
const priorityIngredients: string[] = []; // TODO: Fetch priority ingredients from the user's input
const restrictions: string[] = []; // TODO: Fetch dietary restrictions from the user's profile or input

export class PlannerService {
    public static async generate(profile: Profile, input: GenerateMealPlanInput) {

        const { data, error } = await aiService.generateMealPlan({
            ingredients,
            priorityIngredients,
            people: input.people ?? profile.default_household_size,
            country: profile.country ?? "",
            restrictions,
            preferences: [],
            days: input.days,
        });

        if (error || !data) {
            throw new Error(error?.message || "Failed to generate meal plan");
        }

        return data;
    }
}