import { NextResponse } from "next/server";
import { studyMaterials } from "@/data/mock-study-materials";
import type {StudyMaterialListResponse} from "@/types/study-material";

export async function GET(request: Request){
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "12");

  const start = (page - 1) * pageSize;
  const items = studyMaterials
    .filter((m) => m.visibility === "public")
    .slice(start, start + pageSize);

  const body: StudyMaterialListResponse = {
    items,
    total:studyMaterials.length,
    page,
    pageSize,
  };
  return NextResponse.json(body);
}

export async function POST(request: Request){
  const formData = await request.formData();
  const title = formData.get("title");
  const file = formData.get("file");
  if (!title || !file){
    return NextResponse.json(
      {error:"title and file are required"},
      {status:400}
    );
  }
  return NextResponse.json({ status: "accepted" },{status:202});
}
