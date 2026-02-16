import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const slides = await prisma.heroSlide.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json(slides);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { imageUrl, alt } = body;

  const maxOrder = await prisma.heroSlide.aggregate({ _max: { order: true } });
  const slide = await prisma.heroSlide.create({
    data: {
      imageUrl,
      alt: alt || "",
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });

  return NextResponse.json(slide);
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  if (Array.isArray(body)) {
    for (const item of body) {
      await prisma.heroSlide.update({
        where: { id: item.id },
        data: { order: item.order },
      });
    }
    return NextResponse.json({ success: true });
  }

  const { id, imageUrl, alt, active } = body;
  const slide = await prisma.heroSlide.update({
    where: { id },
    data: { imageUrl, alt, active },
  });

  return NextResponse.json(slide);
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

  await prisma.heroSlide.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
