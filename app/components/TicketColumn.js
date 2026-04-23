"use client";

import TicketCard from "./TicketCard";

const COLUMN_STYLES = {
  High: {
    header: "text-red-600",
    badge: "bg-red-100 text-red-600",
    border: "border-t-red-500",
    icon: "🔴",
  },
  Medium: {
    header: "text-amber-600",
    badge: "bg-amber-100 text-amber-600",
    border: "border-t-amber-400",
    icon: "🟡",
  },
  Low: {
    header: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-600",
    border: "border-t-emerald-500",
    icon: "🟢",
  },
};

export default function TicketColumn({ priority, tickets, onStatusChange }) {
  const style = COLUMN_STYLES[priority] || {
    header: "text-slate-600",
    badge: "bg-slate-100 text-slate-600",
    border: "border-t-slate-400",
    icon: "⚪",
  };

  return (
    <div
      className={`flex flex-col bg-slate-50 rounded-2xl border border-slate-200 border-t-4 ${style.border} overflow-hidden`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="text-sm">{style.icon}</span>
          <h2 className={`text-sm font-bold tracking-wide uppercase ${style.header}`}>
            {priority}
          </h2>
        </div>
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.badge}`}
        >
          {tickets.length}
        </span>
      </div>

      {/* Tickets List */}
      <div className="flex flex-col gap-3 p-3 flex-1 overflow-y-auto min-h-[200px] max-h-[calc(100vh-300px)]">
        {tickets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-10 text-slate-400">
            <svg
              className="w-8 h-8 mb-2 opacity-30"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <p className="text-xs font-medium">No tickets</p>
          </div>
        ) : (
          tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
