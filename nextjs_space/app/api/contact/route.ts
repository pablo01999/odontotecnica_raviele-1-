
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "I campi obbligatori sono: nome, email, oggetto e messaggio" },
        { status: 400 }
      );
    }

    // Save contact form submission to database
    const contactForm = await prisma.contactForm.create({
      data: {
        name,
        email,
        phone: phone || null,
        subject,
        message,
        status: "NEW"
      }
    });

    return NextResponse.json({
      message: "Messaggio inviato con successo",
      id: contactForm.id
    });
  } catch (error) {
    console.error("Error saving contact form:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
