export interface MealPlanInput {
	ingredients: string[];
	priorityIngredients: string[];
	people: number;
	country: string;
	restrictions: string[];
	preferences: string[];
	days: number;
}

export interface ShoppingListItem {
	name: string;
	quantity: number;
	unit: string;
}

export interface DishIngredient {
	name: string;
	quantity: number;
	unit: string;
	from_pantry: boolean;
	priority: boolean;
}

export interface MissingIngredient {
	name: string;
	quantity: number;
	unit: string;
}

export interface Dish {
	name: string;
	description: string;
	estimated_time: number;
	difficulty: "Easy" | "Medium" | "Hard";
	calories: number;
	image_query: string;
	ingredients: DishIngredient[];
	missing_ingredients: MissingIngredient[];
	steps: string[];
}

export interface WeeklyPlanEntry {
	day: string;
	meal: string;
	dish: Dish;
}

export interface MealPlanOutput {
	shopping_list: ShoppingListItem[];
	weekly_plan: WeeklyPlanEntry[];
}

export interface AIServiceInterface {
	generateMealPlan(input: MealPlanInput): Promise<{ data: MealPlanOutput | null; error: Error | null }>;
	chat(messages: { role: "user" | "assistant" | "system"; content: string }[]): Promise<{ data: string | null; error: Error | null }>;
}
