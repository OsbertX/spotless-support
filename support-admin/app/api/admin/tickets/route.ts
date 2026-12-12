import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminUser } from "@/lib/admin";

export async function GET(request: Request) {
  if (!await getAdminUser()) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const q = url.searchParams.get("q")?.trim();
  const tickets = await prisma.supportTicket.findMany({
    where: {
      ...(status && ["OPEN","IN_PROGRESS","RESOLVED","CLOSED"].includes(status) ? { status: status as "OPEN"|"IN_PROGRESS"|"RESOLVED"|"CLOSED" } : {}),
      ...(q ? { OR: [{ reference: { contains: q, mode: "insensitive" } }, { name: { contains: q, mode: "insensitive" } }, { phone: { contains: q, mode: "insensitive" } }] } : {})
    },
    orderBy: { createdAt: "desc" },
    take: 200
  });
  return NextResponse.json(tickets);
}

export async function PATCH(request: Request) {
  if (!await getAdminUser()) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const body = await request.json();
  const id = String(body.id ?? "");
  const status = String(body.status ?? "");
  const priority = String(body.priority ?? "");
  const adminNote = typeof body.adminNote === "string" ? body.adminNote.slice(0, 5000) : undefined;
  if (!id || !["OPEN","IN_PROGRESS","RESOLVED","CLOSED"].includes(status) || !["LOW","MEDIUM","HIGH"].includes(priority)) {
    return NextResponse.json({ error: "Invalid ticket update." }, { status: 400 });
  }
  try {
    const ticket = await prisma.supportTicket.update({
      where: { id },
      data: { status: status as "OPEN"|"IN_PROGRESS"|"RESOLVED"|"CLOSED", priority: priority as "LOW"|"MEDIUM"|"HIGH", ...(adminNote !== undefined ? { adminNote } : {}) }
    });
    return NextResponse.json(ticket);
  } catch {
    return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  }
}