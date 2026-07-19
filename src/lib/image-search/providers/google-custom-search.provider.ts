import { env } from "@core/config/env";
import { ImageSearchServiceInterface, ImageSearchResult } from "../image-search.interface";

export class GoogleCustomSearchProvider implements ImageSearchServiceInterface {
    private apiKey: string;
    private cx: string;

    constructor() {
        this.apiKey = env.googleSearch.apiKey || "";
        this.cx = env.googleSearch.searchEngineId || "";
    }

    async search(query: string, limit = 10): Promise<{ data: ImageSearchResult[] | null; error: Error | null }> {
        try {
            if (!this.apiKey || !this.cx) {
                throw new Error("Google API key or Search Engine ID not configured");
            }

            const url = `https://www.googleapis.com/customsearch/v1?key=${this.apiKey}&cx=${this.cx}&q=${encodeURIComponent(query)}&searchType=image&num=${limit}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Google Search API error: ${response.status}`);
            }

            const data = await response.json() as { items?: Array<{ link: string; title: string; image?: { thumbnailLink: string }; displayLink: string }> };

            const results: ImageSearchResult[] = (data.items || []).map((item) => ({
                url: item.link,
                title: item.title,
                thumbnail: item.image?.thumbnailLink || "",
                source: item.displayLink || "",
            }));

            return { data: results, error: null };
        } catch (error) {
            return { data: null, error: error as Error };
        }
    }
}
