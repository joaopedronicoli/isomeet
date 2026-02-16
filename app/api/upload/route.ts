import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveFile, deleteFile } from "@/lib/upload";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const result = await saveFile(file);

  const media = await prisma.mediaFile.create({
    data: {
      filename: result.filename,
      url: result.url,
      size: result.size,
      mimeType: result.mimeType,
    },
  });

  return NextResponse.json(media);
}

export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  const media = await prisma.mediaFile.findUnique({ where: { id } });
  if (!media) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await deleteFile(media.filename);
  await prisma.mediaFile.delete({ where: { id } });

  return NextResponse.json({ success: true });
}

export async function GET() {
  const files = await prisma.mediaFile.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(files);
}
