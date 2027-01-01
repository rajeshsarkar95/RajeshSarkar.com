import { NextResponse } from "next/server";
import { MongoServerError } from "mongodb";
import { isBlogAdmin } from "@/lib/auth";
import { validateManagedBlogArticle } from "@/lib/blog-validation";
import {
  deleteManagedBlogArticle,
  saveManagedBlogArticle,
  type ManagedBlogArticleInput,
} from "@/lib/blog-store";

export const dynamic = "force-dynamic";

function validId(id: string): boolean {
  return /^[a-f\d]{24}$/i.test(id);
}

function apiError(error: unknown) {
  if (error instanceof MongoServerError && error.code === 11000) {
    return NextResponse.json(
      { error: "That article slug is already in use." },
      { status: 409 },
    );
  }
  if (error instanceof Error && error.message.startsWith("Built-in articles")) {
    return NextResponse.json({ error: error.message }, { status: 409 });
  }
  if (error instanceof Error && error.message.includes("MONGODB_URI")) {
    return NextResponse.json(
      { error: "The blog CMS database is not configured on this deployment." },
      { status: 503 },
    );
  }
  console.error("Blog CMS article operation failed:", error);
  return NextResponse.json(
    { error: "The blog CMS could not complete the request." },
    { status: 500 },
  );
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!validId(params.id)) {
    return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }
  let input: ManagedBlogArticleInput;
  try {
    input = validateManagedBlogArticle(body);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid article data." },
      { status: 400 },
    );
  }
  try {
    return NextResponse.json({
      article: await saveManagedBlogArticle(input, params.id),
    });
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } },
) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!validId(params.id)) {
    return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
  }
  try {
    const deleted = await deleteManagedBlogArticle(params.id);
    return deleted
      ? new NextResponse(null, { status: 204 })
      : NextResponse.json({ error: "Article not found." }, { status: 404 });
  } catch (error) {
    if (error instanceof RangeError || error instanceof TypeError) {
      return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
    }
    return apiError(error);
  }
}
