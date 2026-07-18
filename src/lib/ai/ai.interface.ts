export interface AIGenerateRecipeInput {
    ingredients: string[];
    preferences?: string;
    servings?: number;
}

export interface AIGenerateRecipeOutput {
    name: string;
    description: string;
    ingredients: { name: string; quantity: string; unit: string }[];
    steps: { step_number: number; instruction: string }[];
    prep_time_minutes: number;
    cook_time_minutes: number;
    servings: number;
}

export interface AIServiceInterface {
    generateRecipe(input: AIGenerateRecipeInput): Promise<{ data: AIGenerateRecipeOutput | null; error: Error | null }>;
    chat(messages: { role: "user" | "assistant" | "system"; content: string }[]): Promise<{ data: string | null; error: Error | null }>;
}
