import { AIServiceInterface } from "./ai.interface";
import { OpenAIProvider } from "./providers/openai.provider";

export const aiService: AIServiceInterface = new OpenAIProvider();

export type { AIServiceInterface, AIGenerateRecipeInput, AIGenerateRecipeOutput } from "./ai.interface";
