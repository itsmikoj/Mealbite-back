export interface ImageSearchResult {
    url: string;
    title: string;
    thumbnail: string;
    source: string;
}

export interface ImageSearchServiceInterface {
    search(query: string, limit?: number): Promise<{ data: ImageSearchResult[] | null; error: Error | null }>;
}
