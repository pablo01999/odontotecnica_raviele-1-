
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

    // Check if user is admin
    if ((session.user as any)?.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Accesso negato" },
        { status: 403 }
      );
    }

    const files = await prisma.stlFile.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        uploadedAt: 'desc'
      }
    });

    return NextResponse.json({
      files: files.map(file => ({
        ...file,
        uploadedAt: file.uploadedAt.toISOString(),
        updatedAt: file.updatedAt.toISOString(),
        estimatedCompletion: file.estimatedCompletion?.toISOString() || null,
        completedAt: file.completedAt?.toISOString() || null
      }))
    });
  } catch (error) {
    console.error("Error fetching admin files:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
