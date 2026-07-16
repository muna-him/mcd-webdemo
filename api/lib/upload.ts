import { supabaseAdmin } from "./supabase";
import { env } from "./env";

const BUCKET_NAME = "media";

export async function uploadToStorage(
  path: string,
  body: Buffer,
  contentType: string,
): Promise<string> {
  const { error } = await supabaseAdmin.storage
    .from(BUCKET_NAME)
    .upload(path, body, {
      contentType,
      upsert: false,
    });

  if (error) {
    throw new Error(`Storage upload failed: ${error.message}`);
  }

  const { data: urlData } = supabaseAdmin.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  return urlData.publicUrl;
}

export function isStorageConfigured(): boolean {
  return !!(env.supabaseUrl && env.supabaseServiceRoleKey);
}
