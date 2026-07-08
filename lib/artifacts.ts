import { put } from "@vercel/blob";

/**
 * Store the exported AE brief in Vercel Blob and return its public URL.
 * Returns null when Blob is not connected (local dev without token).
 */
export async function storeBrief(
  slug: string,
  text: string,
): Promise<string | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const blob = await put(`briefs/${slug}.txt`, text, {
      access: "public",
      contentType: "text/plain; charset=utf-8",
      allowOverwrite: true,
    });
    console.log("[blob] brief stored", { slug, url: blob.url });
    return blob.url;
  } catch (error) {
    console.error("[blob] store failed", { slug, error });
    return null;
  }
}
