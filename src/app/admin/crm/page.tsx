"use client";

import { useState, useEffect } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  Users2,
  Kanban,
  ListFilter,
  Plus,
  ArrowRight,
  Phone,
  Mail,
  Calendar,
  Clock,
  Sparkles,
  Building2,
  CheckCircle2,
} from "lucide-react";

export default function AdminCrmPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"KANBAN" | "CONTACTS">("KANBAN");

  const stages = [
    "NEW",
    "ASSIGNED",
    "CONTACTED",
    "QUALIFIED",
    "PROPOSAL",
    "CONVERTED",
  ];

  const loadData = () => {
    setLoading(true);
    fetch("/api/admin/crm")
      .then((res) => res.json())
      .then((data) => {
        if (data.leads) setLeads(data.leads);
        if (data.contacts) setContacts(data.contacts);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMoveStage = async (leadId: string, newStage: string) => {
    try {
      const res = await fetch("/api/admin/crm", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId, stage: newStage }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, stage: newStage } : l))
        );
      }
    } catch {
      alert("Failed to update stage");
    }
  };

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Donor, Volunteer & CSR Relations
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            CRM & Lead Pipeline
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Unified Contact 360° • Multi-stage Kanban • Automated activity timeline
          </p>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewMode("KANBAN")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              viewMode === "KANBAN"
                ? "bg-brand-500 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Kanban className="w-3.5 h-3.5" />
            <span>Kanban Pipeline</span>
          </button>
          <button
            onClick={() => setViewMode("CONTACTS")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              viewMode === "CONTACTS"
                ? "bg-brand-500 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Users2 className="w-3.5 h-3.5" />
            <span>Contacts 360° ({contacts.length})</span>
          </button>
        </div>
      </div>

      {/* KANBAN VIEW */}
      {viewMode === "KANBAN" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 overflow-x-auto pb-6">
          {stages.map((stage) => {
            const stageLeads = leads.filter((l) => l.stage === stage);
            return (
              <div
                key={stage}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-4 flex flex-col justify-between min-w-[220px]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                    <span className="text-[11px] font-extrabold text-slate-300 uppercase tracking-wider">
                      {stage}
                    </span>
                    <span className="text-xs font-bold bg-slate-800 text-brand-400 px-2 py-0.5 rounded-full">
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {stageLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-2xl p-3.5 space-y-2 shadow-sm transition-all"
                      >
                        <div className="font-bold text-xs text-white leading-snug">
                          {lead.title}
                        </div>

                        <div className="text-[11px] text-slate-400">
                          {lead.contact?.name} • {lead.contact?.organization || lead.source}
                        </div>

                        {lead.estimatedValue && (
                          <div className="text-xs font-extrabold text-emerald-400">
                            {formatCurrency(lead.estimatedValue)}
                          </div>
                        )}

                        {/* Quick Move Select */}
                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                          <span className="text-[10px] text-slate-500">Stage:</span>
                          <select
                            value={lead.stage}
                            onChange={(e) => handleMoveStage(lead.id, e.target.value)}
                            className="bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-300 rounded px-1.5 py-0.5"
                          >
                            {stages.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CONTACTS 360° VIEW */}
      {viewMode === "CONTACTS" && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] uppercase tracking-wider text-slate-500 bg-slate-950/60 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-5">Contact Name</th>
                  <th className="py-3 px-5">Email & Phone</th>
                  <th className="py-3 px-5">Organization</th>
                  <th className="py-3 px-5">Type</th>
                  <th className="py-3 px-5">Donations Total</th>
                  <th className="py-3 px-5">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-medium">
                {contacts.map((c) => {
                  const totalGifts = c.donations?.reduce(
                    (acc: number, d: any) => acc + (d.status === "SUCCESSFUL" ? d.amount : 0),
                    0
                  );
                  return (
                    <tr key={c.id} className="hover:bg-slate-800/40">
                      <td className="py-3.5 px-5 font-bold text-white">{c.name}</td>
                      <td className="py-3.5 px-5 text-slate-400">
                        <div>{c.email}</div>
                        <div className="text-[10px] text-slate-500">{c.phone || "—"}</div>
                      </td>
                      <td className="py-3.5 px-5 text-slate-300">
                        {c.organization || "Individual"}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="px-2 py-0.5 rounded-md bg-brand-500/10 text-brand-300 border border-brand-500/20 text-[10px] font-bold">
                          {c.type}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 font-bold text-emerald-400">
                        {formatCurrency(totalGifts || 0)}
                      </td>
                      <td className="py-3.5 px-5 text-slate-500 text-[11px]">
                        {formatDate(c.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

