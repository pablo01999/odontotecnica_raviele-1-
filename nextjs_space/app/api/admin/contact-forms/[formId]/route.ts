
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { formId: string } }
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

    const { formId } = params;
    const { status } = await req.json();

    const updatedForm = await prisma.contactForm.update({
      where: { id: formId },
      data: {
        status,
        updatedAt: new Date()
      }
    });

    return NextResponse.json({
      message: "Stato aggiornato con successo",
      form: {
        ...updatedForm,
        createdAt: updatedForm.createdAt.toISOString(),
        updatedAt: updatedForm.updatedAt.toISOString()
      }
    });
  } catch (error) {
    console.error("Error updating contact form:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
