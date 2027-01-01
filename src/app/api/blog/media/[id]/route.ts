import { NextResponse } from "next/server";
import { Readable } from "node:stream";
import { ObjectId } from "mongodb";
import { isBlogAdmin } from "@/lib/auth";
import { getBlogMediaBucket, isBlogMediaPublic } from "@/lib/blog-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  if (!/^[a-f\d]{24}$/i.test(params.id)) {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }

  try {
    const id = new ObjectId(params.id);
    const bucket = await getBlogMediaBucket();
    const file = await bucket.find({ _id: id }).next();
    if (!file) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }

    const url = `/api/blog/media/${params.id}`;
    const isAdmin = await isBlogAdmin();
    if (!isAdmin && !(await isBlogMediaPublic(url))) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }

    const stream = bucket.openDownloadStream(id);
    return new Response(Readable.toWeb(stream) as ReadableStream, {
      headers: {
        "Content-Type": String(file.metadata?.contentType ?? "application/octet-stream"),
        "Content-Length": String(file.length),
        "Cache-Control": isAdmin
          ? "private, no-store"
          : "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Blog image retrieval failed:", error);
    return NextResponse.json(
      { error: "The image could not be loaded." },
      { status: 500 },
    );
  }
}
