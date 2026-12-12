import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminUser } from "@/lib/admin";
import { signOut } from "@/app/login/actions";
import TicketTable from "./tickets";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getAdminUser();
  if (!user) redirect("/login");
  const [total, open, progress, resolved, tickets] = await Promise.all([
    prisma.supportTicket.count(),
    prisma.supportTicket.count({ where: { status: "OPEN" } }),
    prisma.supportTicket.count({ where: { status: "IN_PROGRESS" } }),
    prisma.supportTicket.count({ where: { status: "RESOLVED" } }),
    prisma.supportTicket.findMany({ orderBy: { createdAt: "desc" }, take: 100 })
  ]);
  return <main className="shell">
    <header className="top"><div><div className="brand">SPOTLESS <span>SUPPORT</span></div><p className="muted">Customer support administration</p></div><form action={signOut}><button className="secondary">Sign out</button></form></header>
    <section className="grid">
      {[["All tickets",total],["Open",open],["In progress",progress],["Resolved",resolved]].map(([label,value])=><div className="stat" key={label}><span className="muted">{label}</span><strong>{value}</strong></div>)}
    </section>
    <section className="panel"><h2>Ticket inbox</h2><p className="muted">Review customer requests, assign priority and update progress. Latest 100 tickets are shown.</p><TicketTable initialTickets={tickets.map(t=>({...t,createdAt:t.createdAt.toISOString()}))} /></section>
  </main>;
}