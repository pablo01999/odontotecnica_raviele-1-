
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { fileId: string } }
) {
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

    const { fileId } = params;
    const { status, notes, estimatedCompletion } = await req.json();

    const updateData: any = {
      status,
      notes,
      updatedAt: new Date()
    };

    if (estimatedCompletion) {
      updateData.estimatedCompletion = new Date(estimatedCompletion);
    } else {
      updateData.estimatedCompletion = null;
    }

    if (status === 'COMPLETED' || status === 'DELIVERED') {
      updateData.completedAt = new Date();
    }

    const updatedFile = await prisma.stlFile.update({
      where: { id: fileId },
      data: updateData,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    return NextResponse.json({
      message: "File aggiornato con successo",
      file: {
        ...updatedFile,
        uploadedAt: updatedFile.uploadedAt.toISOString(),
        updatedAt: updatedFile.updatedAt.toISOString(),
        estimatedCompletion: updatedFile.estimatedCompletion?.toISOString() || null,
        completedAt: updatedFile.completedAt?.toISOString() || null
      }
    });
  } catch (error) {
    console.error("Error updating file:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
