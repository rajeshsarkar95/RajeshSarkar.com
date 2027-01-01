import { NextResponse } from "next/server";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { isBlogAdmin } from "@/lib/auth";
import { getBlogMediaBucket } from "@/lib/blog-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

function validImageBytes(buffer: Buffer, mimeType: string): boolean {
  if (mimeType === "image/jpeg") {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  if (mimeType === "image/webp") {
    return (
      buffer.length >= 12 &&
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    );
  }
  return (
    mimeType === "image/avif" &&
    buffer.length >= 12 &&
    buffer.toString("ascii", 4, 8) === "ftyp" &&
    ["avif", "avis"].includes(buffer.toString("ascii", 8, 12))
  );
}

export async function POST(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "A valid image upload is required." }, { status: 400 });
  }
  const file = form.get("file");
  if (!file || typeof file === "string" || !("arrayBuffer" in file)) {
    return NextResponse.json({ error: "Choose an image file to upload." }, { status: 400 });
  }
  if (file.size < 1 || file.size > MAX_IMAGE_SIZE) {
    return NextResponse.json(
      { error: "Images must be no larger than 4 MB." },
      { status: 400 },
    );
  }
  if (!IMAGE_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Use a JPEG, PNG, WebP, or AVIF image." },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!validImageBytes(buffer, file.type)) {
    return NextResponse.json(
      { error: "The image contents do not match the selected image type." },
      { status: 400 },
    );
  }

  try {
    const bucket = await getBlogMediaBucket();
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100);
    const upload = bucket.openUploadStream(
      `${Date.now()}-${safeName || "article-image"}`,
      { contentType: file.type },
    );
    await pipeline(Readable.from([buffer]), upload);
    return NextResponse.json(
      { url: `/api/blog/media/${upload.id.toString()}` },
      { status: 201 },
    );
  } catch (error) {
    console.error("Blog image upload failed:", error);
    return NextResponse.json(
      { error: "The image could not be stored. Check the CMS database configuration." },
      { status: 500 },
    );
  }
}
