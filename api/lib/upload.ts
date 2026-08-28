import { supabaseAdmin } from "./supabase";
import { env } from "./env";

const BUCKET_NAME = "media";

const extensionByMimeType: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "application/pdf": "pdf",
  "video/mp4": "mp4",
};

export function hasValidFileSignature(contentType: string, body: Buffer): boolean {
  switch (contentType) {
    case "image/jpeg":
      return body.length >= 3 && body.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
    case "image/png":
      return body.length >= 8 && body.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case "image/webp":
      return body.length >= 12 && body.toString("ascii", 0, 4) === "RIFF" && body.toString("ascii", 8, 12) === "WEBP";
    case "image/gif":
      return body.length >= 6 && ["GIF87a", "GIF89a"].includes(body.toString("ascii", 0, 6));
    case "application/pdf":
      return body.length >= 5 && body.toString("ascii", 0, 5) === "%PDF-";
    case "video/mp4":
      return body.length >= 12 && body.toString("ascii", 4, 8) === "ftyp";
    default:
      return false;
  }
}

export function extensionForMimeType(contentType: string): string {
  return extensionByMimeType[contentType] ?? "bin";
}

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
