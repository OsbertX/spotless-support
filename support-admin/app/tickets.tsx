"use client";
import { useMemo, useState } from "react";

type Ticket = {id:string;reference:string;name:string;phone:string|null;category:string;orderRef:string|null;message:string;status:string;priority:string;adminNote:string|null;createdAt:string};
export default function TicketTable({initialTickets}:{initialTickets:Ticket[]}) {
  const [tickets,setTickets] = useState(initialTickets);
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("ALL");
  const [selected,setSelected] = useState<Ticket|null>(null);
  const [saving,setSaving] = useState(false);
  const visible = useMemo(()=>tickets.filter(t=>(filter==="ALL"||t.status===filter)&&[t.reference,t.name,t.phone??""].join(" ").toLowerCase().includes(query.toLowerCase())),[tickets,filter,query]);
  async function save() {
    if(!selected) return;
    setSaving(true);
    const response=await fetch("/api/admin/tickets",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:selected.id,status:selected.status,priority:selected.priority,adminNote:selected.adminNote??""})});
    setSaving(false);
    if(!response.ok){alert("Could not update ticket.");return;}
    const updated=await response.json();
    setTickets(current=>current.map(t=>t.id===updated.id?{...t,...updated,createdAt:updated.createdAt}:t));
    setSelected(null);
  }
  return <>
    <div className="filters"><input aria-label="Search tickets" placeholder="Search reference, name or phone" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Filter status" value={filter} onChange={e=>setFilter(e.target.value)}><option value="ALL">All statuses</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="RESOLVED">Resolved</option><option value="CLOSED">Closed</option></select></div>
    <div className="table-wrap"><table><thead><tr><th>Reference</th><th>Customer</th><th>Category</th><th>Status</th><th>Priority</th><th>Received</th><th></th></tr></thead><tbody>
      {visible.map(t=><tr key={t.id}><td>{t.reference}</td><td>{t.name}<br/><span className="muted">{t.phone||"No phone"}</span></td><td>{t.category}</td><td><span className="badge">{t.status.replace("_"," ")}</span></td><td>{t.priority}</td><td>{new Date(t.createdAt).toLocaleDateString()}</td><td><button className="secondary" onClick={()=>setSelected(t)}>Open</button></td></tr>)}
      {!visible.length&&<tr><td colSpan={7} className="muted">No matching tickets.</td></tr>}
    </tbody></table></div>
    {selected&&<div className="panel"><div className="top"><div><h2>{selected.reference}</h2><p className="muted">{selected.name} · {selected.phone||"No callback number"}</p></div><button className="secondary" onClick={()=>setSelected(null)}>Close</button></div>
      <div className="detail"><div><label>Category</label><p>{selected.category}</p></div><div><label>Order / transaction reference</label><p>{selected.orderRef||"Not supplied"}</p></div><div style={{gridColumn:"1 / -1"}}><label>Customer message</label><p>{selected.message}</p></div></div>
      <div className="filters"><label>Status <select value={selected.status} onChange={e=>setSelected({...selected,status:e.target.value})}><option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="RESOLVED">Resolved</option><option value="CLOSED">Closed</option></select></label><label>Priority <select value={selected.priority} onChange={e=>setSelected({...selected,priority:e.target.value})}><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option></select></label></div>
      <label className="muted">Internal admin note<textarea rows={3} style={{display:"block",width:"100%",marginTop:8}} value={selected.adminNote||""} onChange={e=>setSelected({...selected,adminNote:e.target.value})}/></label>
      <p><button onClick={save} disabled={saving}>{saving?"Saving…":"Save changes"}</button></p>
    </div>}
  </>;
}