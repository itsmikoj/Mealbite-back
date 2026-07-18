import OpenAI from "openai";
import { env } from "@core/config/env";
import { AI_MODEL } from "@core/config/constants";
import { AIServiceInterface, AIGenerateRecipeInput, AIGenerateRecipeOutput } from "../ai.interface";

export class OpenAIProvider implements AIServiceInterface {
	private client: OpenAI;

	constructor() {
		this.client = new OpenAI({ apiKey: env.openai.apiKey });
	}

	async generateRecipe(input: AIGenerateRecipeInput): Promise<{ data: AIGenerateRecipeOutput | null; error: Error | null }> {
		try {
			const prompt = `Generate a recipe with the following ingredients: ${input.ingredients.join(", ")}.
Preferences: ${input.preferences || "None"}
Servings: ${input.servings || 4}

Return a JSON object with the following structure:
{
    "name": "Recipe name",
    "description": "Brief description",
    "ingredients": [{"name": "ingredient", "quantity": "1", "unit": "cup"}],
    "steps": [{"step_number": 1, "instruction": "Step instruction"}],
    "prep_time_minutes": 15,
    "cook_time_minutes": 30,
    "servings": 4
}`;

			const completion = await this.client.chat.completions.create({
				model: AI_MODEL,
				messages: [{ role: "user", content: prompt }],
				response_format: { type: "json_object" },
			});

			const content = completion.choices[0]?.message?.content;
			if (!content) throw new Error("No content in response");

			const recipe = JSON.parse(content) as AIGenerateRecipeOutput;

			return { data: recipe, error: null };
		} catch (error) {
			return { data: null, error: error as Error };
		}
	}

	async chat(
		messages: { role: "user" | "assistant" | "system"; content: string }[],
	): Promise<{ data: string | null; error: Error | null }> {
		try {
			const completion = await this.client.chat.completions.create({
				model: AI_MODEL,
				messages,
			});

			const content = completion.choices[0]?.message?.content;

			return { data: content || null, error: null };
		} catch (error) {
			return { data: null, error: error as Error };
		}
	}
}
