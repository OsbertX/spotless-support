import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const categories = new Set(["Order status","Payment enquiry","SPOTLESS DATA support","SPOTLESS CARD enquiry","Technical issue","General enquiry","Partnership"]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim().slice(0, 100);
    const phone = String(body.phone ?? "").trim().slice(0, 30) || null;
    const category = String(body.category ?? "").trim();
    const orderRef = String(body.orderRef ?? "").trim().slice(0, 100) || null;
    const message = String(body.message ?? "").trim().slice(0, 5000);
    if (name.length < 2 || !categories.has(category) || message.length < 10) {
      return NextResponse.json({ error: "Please provide a valid name, category and message (at least 10 characters)." }, { status: 400 });
    }
    const reference = `SS-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${crypto.randomUUID().slice(0,5).toUpperCase()}`;
    const ticket = await prisma.supportTicket.create({
      data: { reference, name, phone, category, orderRef, message }
    });
    return NextResponse.json({ reference: ticket.reference, status: ticket.status }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create the support request right now." }, { status: 500 });
  }
}