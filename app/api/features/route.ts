import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  const where: { active: boolean; type?: string } = { active: true };
  if (type) where.type = type;

  const features = await prisma.feature.findMany({
    where,
    orderBy: { order: "asc" },
  });
  return NextResponse.json(features);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, icon, type } = body;

  const maxOrder = await prisma.feature.aggregate({
    _max: { order: true },
    where: { type },
  });

  const feature = await prisma.feature.create({
    data: {
      title,
      description,
      icon: icon || "Zap",
      type,
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });

  return NextResponse.json(feature);
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id, title, description, icon, type, active } = body;

  const feature = await prisma.feature.update({
    where: { id },
    data: { title, description, icon, type, active },
  });

  return NextResponse.json(feature);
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

  await prisma.feature.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
