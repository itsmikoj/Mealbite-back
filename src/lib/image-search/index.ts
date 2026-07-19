import { ImageSearchServiceInterface } from "./image-search.interface";
import { GoogleCustomSearchProvider } from "./providers/google-custom-search.provider";

export const imageSearchService: ImageSearchServiceInterface = new GoogleCustomSearchProvider();

export type { ImageSearchServiceInterface, ImageSearchResult } from "./image-search.interface";
