
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Devi essere autenticato" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId || userId !== session.user.id) {
      return NextResponse.json(
        { error: "Non autorizzato" },
        { status: 403 }
      );
    }

    const files = await prisma.stlFile.findMany({
      where: {
        userId: userId
      },
      orderBy: {
        uploadedAt: 'desc'
      },
      select: {
        id: true,
        filename: true,
        originalName: true,
        fileSize: true,
        uploadedAt: true,
        status: true,
        notes: true,
        estimatedCompletion: true
      }
    });

    return NextResponse.json({
      files: files.map(file => ({
        ...file,
        uploadedAt: file.uploadedAt.toISOString(),
        estimatedCompletion: file.estimatedCompletion?.toISOString() || null
      }))
    });
  } catch (error) {
    console.error("Error fetching user files:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
