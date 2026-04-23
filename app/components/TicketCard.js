"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const STATUS_STYLES = {
  Open: "bg-sky-50 text-sky-700 border-sky-200",
  "In Progress": "bg-amber-50 text-amber-700 border-amber-200",
  Closed: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const PRIORITY_DOT = { High: "bg-red-500", Medium: "bg-amber-400", Low: "bg-emerald-400" };

export default function TicketCard({ ticket, onStatusChange }) {
  const [updating, setUpdating] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(ticket.status);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setUpdating(true);
    try {
      const { error } = await supabase.from("tickets").update({ status: newStatus }).eq("id", ticket.id);
      if (error) throw new Error(error.message);
      setCurrentStatus(newStatus);
      if (onStatusChange) onStatusChange(ticket.id, newStatus);
    } catch (err) {
      console.error("Status update error:", err);
    } finally {
      setUpdating(false);
    }
  };

  const formattedDate = new Date(ticket.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

  return (
    <div className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-1 ${PRIORITY_DOT[ticket.priority] || "bg-slate-300"}`} />
          <h3 className="text-sm font-semibold text-slate-800 leading-snug truncate">{ticket.title}</h3>
        </div>
        <span className="flex-shrink-0 text-xs font-mono text-slate-400">#{ticket.id?.slice(0, 6)}</span>
      </div>
      {ticket.description && <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{ticket.description}</p>}
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
        <span className="text-[10px] text-slate-400">{formattedDate}</span>
        <select value={currentStatus} onChange={handleStatusChange} disabled={updating} className={`text-xs font-medium px-2 py-1 rounded-lg border cursor-pointer transition-all duration-150 outline-none focus:ring-2 focus:ring-offset-1 focus:ring-slate-300 disabled:opacity-60 disabled:cursor-not-allowed ${STATUS_STYLES[currentStatus] || "bg-slate-50 text-slate-600 border-slate-200"}`}>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
      </div>
    </div>
  );
}
