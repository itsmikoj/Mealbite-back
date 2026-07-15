import OpenAI from "openai";

const DEFAULT_MODEL = "gpt-4.1-mini";

if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
}

export const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function askText(prompt: string, model = DEFAULT_MODEL): Promise<string> {
    const response = await openai.chat.completions.create({
        model,
        messages: [{ role: "user", content: prompt }],
    });
    const content = response.choices[0]?.message?.content;
    if (!content) {
        throw new Error("OpenAI response did not include content");
    }
    return content;
}

export async function askImage<T>(
    prompt: string,
    image_base64: string,
    model = DEFAULT_MODEL
): Promise<T> {
    const response = await openai.chat.completions.create({
        model,
        messages: [
            {
                role: "user",
                content: [
                    { type: "text", text: prompt },
                    {
                        type: "image_url",
                        image_url: { url: `data:image/webp;base64,${image_base64}` }
                    },
                ],
            },
        ],
        response_format: { type: "json_object" },
    });
    const content = response.choices[0]?.message?.content;
    if (!content) {
        throw new Error("OpenAI response did not include content");
    }
    return JSON.parse(content) as T;
}