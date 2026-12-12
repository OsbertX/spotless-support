import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const reference = new URL(request.url).searchParams.get("reference")?.trim().toUpperCase();
  if (!reference || !/^SS-\d{8}-[A-F0-9]{5}$/.test(reference)) {
    return NextResponse.json({ error: "Enter a valid ticket reference." }, { status: 400 });
  }
  const ticket = await prisma.supportTicket.findUnique({
    where: { reference },
    select: { reference: true, category: true, status: true, createdAt: true, updatedAt: true }
  });
  if (!ticket) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  return NextResponse.json(ticket);
}