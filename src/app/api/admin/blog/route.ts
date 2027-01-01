import { NextResponse } from "next/server";
import { MongoServerError } from "mongodb";
import { isBlogAdmin } from "@/lib/auth";
import { validateManagedBlogArticle } from "@/lib/blog-validation";
import {
  listManagedBlogArticles,
  saveManagedBlogArticle,
  type ManagedBlogArticleInput,
} from "@/lib/blog-store";

export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ error: "Sign in as the authorized blog editor." }, { status: 401 });
}

function serverError(error: unknown) {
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
  console.error("Blog CMS request failed:", error);
  return NextResponse.json(
    { error: "The blog CMS could not complete the request." },
    { status: 500 },
  );
}

export async function GET() {
  if (!(await isBlogAdmin())) return unauthorized();
  try {
    return NextResponse.json({ articles: await listManagedBlogArticles() });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request: Request) {
  if (!(await isBlogAdmin())) return unauthorized();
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
    const article = await saveManagedBlogArticle(input);
    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
