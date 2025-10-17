
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { uploadFile } from "@/lib/s3";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Devi essere autenticato per caricare file" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "Nessun file selezionato" },
        { status: 400 }
      );
    }

    // Validate file type
    if (!file.name.toLowerCase().endsWith('.stl')) {
      return NextResponse.json(
        { error: "Solo file .STL sono accettati" },
        { status: 400 }
      );
    }

    // Validate file size (50MB limit)
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "Il file supera i 50MB di dimensione massima" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Upload to S3
    const cloud_storage_path = await uploadFile(buffer, file.name);

    // Save file info to database
    const stlFile = await prisma.stlFile.create({
      data: {
        filename: file.name,
        originalName: file.name,
        cloud_storage_path,
        fileSize: file.size,
        userId: session.user.id,
        status: "PENDING"
      }
    });

    return NextResponse.json({
      message: "File caricato con successo",
      file: {
        id: stlFile.id,
        filename: stlFile.filename,
        originalName: stlFile.originalName,
        fileSize: stlFile.fileSize,
        status: stlFile.status,
        uploadedAt: stlFile.uploadedAt
      }
    });
  } catch (error) {
    console.error("Error uploading file:", error);
    return NextResponse.json(
      { error: "Errore interno del server durante il caricamento" },
      { status: 500 }
    );
  }
}
