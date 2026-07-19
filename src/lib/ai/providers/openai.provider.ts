import OpenAI from "openai";
import { env } from "@core/config/env";
import { AI_MODEL } from "@core/config/constants";
import { AIServiceInterface, MealPlanInput, MealPlanOutput } from "../ai.interface";
import { buildMealPlanPrompt } from "../prompts/mealplan.prompt";
import { MEAL_PLAN_JSON_SCHEMA } from "../schemas/mealplan.schema";

export class OpenAIProvider implements AIServiceInterface {
	private client: OpenAI;

	constructor() {
		this.client = new OpenAI({ apiKey: env.openai.apiKey });
	}

	async generateMealPlan(input: MealPlanInput): Promise<{ data: MealPlanOutput | null; error: Error | null }> {
		try {
			const prompt = buildMealPlanPrompt(input);

			const completion = await this.client.chat.completions.create({
				model: AI_MODEL,
				messages: [{ role: "user", content: prompt }],
				response_format: { type: "json_schema", json_schema: MEAL_PLAN_JSON_SCHEMA },
			});

			const content = completion.choices[0]?.message?.content;
			if (!content) throw new Error("No content in response");

			const mealPlan = JSON.parse(content) as MealPlanOutput;

			return { data: mealPlan, error: null };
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
