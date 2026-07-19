import { supabaseAdmin } from "@lib/supabase/client";
import { StorageServiceInterface, StorageUploadResult, StorageFile } from "../storage.interface";

export class SupabaseStorageProvider implements StorageServiceInterface {
    async upload(bucket: string, path: string, file: Buffer | File, contentType?: string): Promise<{ data: StorageUploadResult | null; error: Error | null }> {
        try {
            const options: { contentType?: string; upsert: boolean } = { upsert: false };
            if (contentType) {
                options.contentType = contentType;
            }

            const { data, error } = await supabaseAdmin.storage
                .from(bucket)
                .upload(path, file, options);

            if (error) throw error;

            return {
                data: data as StorageUploadResult,
                error: null,
            };
        } catch (error) {
            return { data: null, error: error as Error };
        }
    }

    async download(bucket: string, path: string): Promise<{ data: Buffer | null; error: Error | null }> {
        try {
            const { data, error } = await supabaseAdmin.storage
                .from(bucket)
                .download(path);

            if (error) throw error;

            const buffer = Buffer.from(await data.arrayBuffer());

            return { data: buffer, error: null };
        } catch (error) {
            return { data: null, error: error as Error };
        }
    }

    async delete(bucket: string, paths: string[]): Promise<{ error: Error | null }> {
        try {
            const { error } = await supabaseAdmin.storage
                .from(bucket)
                .remove(paths);

            if (error) throw error;

            return { error: null };
        } catch (error) {
            return { error: error as Error };
        }
    }

    async getPublicUrl(bucket: string, path: string): Promise<{ data: string | null; error: Error | null }> {
        try {
            const { data } = supabaseAdmin.storage
                .from(bucket)
                .getPublicUrl(path);

            return { data: data.publicUrl, error: null };
        } catch (error) {
            return { data: null, error: error as Error };
        }
    }

    async list(bucket: string, prefix?: string): Promise<{ data: StorageFile[] | null; error: Error | null }> {
        try {
            const { data, error } = await supabaseAdmin.storage
                .from(bucket)
                .list(prefix);

            if (error) throw error;

            return {
                data: (data as unknown as StorageFile[]) ?? null,
                error: null,
            };
        } catch (error) {
            return { data: null, error: error as Error };
        }
    }
}
