// صور التقدّم. يعمل على الخادم فقط
import "server-only";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { claims, db } from "./db";
import type { Text } from "./text";

/** يحوّل الصورة إلى WebP ويحذف منها بيانات الموقع المخفية، ثم يرفعها ويعيد رابطها */
export async function uploadPhoto(file: File): Promise<{ url: string } | { error: keyof Text }> {
  let webp: Buffer;
  try {
    webp = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 30_000_000 })
      .rotate().resize(1600, 1600, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  } catch {
    return { error: "ePhotoRead" };
  }
  const path = `${(await claims())!.sub}/${randomUUID()}.webp`;
  const bucket = (await db()).storage.from("progress-photos");
  const { error } = await bucket.upload(path, webp, { contentType: "image/webp", cacheControl: "31536000" });
  if (error) {
    console.error(`Storage: ${error.message}`);
    return { error: "ePhotoSend" };
  }
  return { url: bucket.getPublicUrl(path).data.publicUrl };
}
