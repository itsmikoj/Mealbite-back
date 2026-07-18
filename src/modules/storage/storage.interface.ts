export interface StorageFile {
    name: string;
    id: string;
    bucketId: string;
    createdAt: string;
    updatedAt: string;
}

export interface StorageUploadResult {
    path: string;
    id: string;
}

export interface StorageServiceInterface {
    upload(bucket: string, path: string, file: Buffer | File, contentType?: string): Promise<{ data: StorageUploadResult | null; error: Error | null }>;
    download(bucket: string, path: string): Promise<{ data: Buffer | null; error: Error | null }>;
    delete(bucket: string, paths: string[]): Promise<{ error: Error | null }>;
    getPublicUrl(bucket: string, path: string): Promise<{ data: string | null; error: Error | null }>;
    list(bucket: string, prefix?: string): Promise<{ data: StorageFile[] | null; error: Error | null }>;
}
