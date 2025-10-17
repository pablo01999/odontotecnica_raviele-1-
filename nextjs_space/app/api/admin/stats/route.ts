
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { format } from "date-fns";
import { it } from "date-fns/locale";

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

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // Get statistics
    const [
      totalFiles,
      totalUsers,
      filesInProgress,
      filesCompleted,
      filesThisMonth,
      contactForms,
      recentFiles,
      recentUsers,
      recentContacts
    ] = await Promise.all([
      prisma.stlFile.count(),
      prisma.user.count({ where: { role: 'USER' } }),
      prisma.stlFile.count({ where: { status: 'IN_PROGRESS' } }),
      prisma.stlFile.count({ where: { status: { in: ['COMPLETED', 'DELIVERED'] } } }),
      prisma.stlFile.count({ where: { uploadedAt: { gte: startOfMonth } } }),
      prisma.contactForm.count(),
      prisma.stlFile.findMany({
        take: 3,
        orderBy: { uploadedAt: 'desc' },
        include: { user: { select: { name: true } } }
      }),
      prisma.user.findMany({
        take: 2,
        where: { role: 'USER' },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.contactForm.findMany({
        take: 2,
        orderBy: { createdAt: 'desc' }
      })
    ]);

    // Build recent activity
    const recentActivity: Array<{
      type: 'file' | 'user' | 'contact';
      description: string;
      date: string;
    }> = [];

    // Add recent files
    recentFiles.forEach(file => {
      recentActivity.push({
        type: 'file',
        description: `Nuovo file caricato: ${file.originalName} da ${file.user?.name || 'Cliente'}`,
        date: format(new Date(file.uploadedAt), 'dd MMM HH:mm', { locale: it })
      });
    });

    // Add recent users
    recentUsers.forEach(user => {
      recentActivity.push({
        type: 'user',
        description: `Nuovo cliente registrato: ${user.name || user.email}`,
        date: format(new Date(user.createdAt), 'dd MMM HH:mm', { locale: it })
      });
    });

    // Add recent contacts
    recentContacts.forEach(contact => {
      recentActivity.push({
        type: 'contact',
        description: `Nuovo messaggio da: ${contact.name} - ${contact.subject}`,
        date: format(new Date(contact.createdAt), 'dd MMM HH:mm', { locale: it })
      });
    });

    // Sort by date (most recent first)
    recentActivity.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return NextResponse.json({
      totalFiles,
      totalUsers,
      filesInProgress,
      filesCompleted,
      filesThisMonth,
      contactForms,
      recentActivity: recentActivity.slice(0, 5) // Show only top 5
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
