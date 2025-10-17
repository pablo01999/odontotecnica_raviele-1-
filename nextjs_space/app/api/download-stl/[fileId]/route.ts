
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { downloadFile } from "@/lib/s3";

export const dynamic = "force-dynamic";

export async function GET(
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

    const { fileId } = params;

    // Find the file and verify ownership or admin access
    const stlFile = await prisma.stlFile.findUnique({
      where: { id: fileId },
      include: { user: true }
    });

    if (!stlFile) {
      return NextResponse.json(
        { error: "File non trovato" },
        { status: 404 }
      );
    }

    // Check if user owns the file or is admin
    const isOwner = stlFile.userId === session.user.id;
    const isAdmin = (session.user as any)?.role === "ADMIN";

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { error: "Non autorizzato a scaricare questo file" },
        { status: 403 }
      );
    }

    // Only allow download if file is completed or delivered
    if (!['COMPLETED', 'DELIVERED'].includes(stlFile.status)) {
      return NextResponse.json(
        { error: "File non ancora pronto per il download" },
        { status: 400 }
      );
    }

    // Generate signed URL for download
    const signedUrl = await downloadFile(stlFile.cloud_storage_path);

    return new NextResponse(signedUrl, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain'
      }
    });
  } catch (error) {
    console.error("Error downloading file:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
