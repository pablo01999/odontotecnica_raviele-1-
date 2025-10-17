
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

    const forms = await prisma.contactForm.findMany({
      orderBy: [
        { status: 'asc' }, // NEW first, then READ, then REPLIED
        { createdAt: 'desc' }
      ]
    });

    return NextResponse.json({
      forms: forms.map(form => ({
        ...form,
        createdAt: form.createdAt.toISOString(),
        updatedAt: form.updatedAt.toISOString()
      }))
    });
  } catch (error) {
    console.error("Error fetching contact forms:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
