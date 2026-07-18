import { StorageServiceInterface } from "./storage.interface";
import { SupabaseStorageProvider } from "./providers/supabase-storage.provider";

export const storageService: StorageServiceInterface = new SupabaseStorageProvider();

export type { StorageServiceInterface, StorageFile, StorageUploadResult } from "./storage.interface";
