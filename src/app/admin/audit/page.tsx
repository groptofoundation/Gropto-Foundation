import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CheckCircle2, ShieldCheck, Filter, Clock } from "lucide-react";

export const revalidate = 0;

export default async function AdminAuditPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const logs = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Compliance & System Accountability (PRD Section 19)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Immutable Audit Trail
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Logs all logins, refunds, data modifications, certificate actions, and financial events
          </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[11px] uppercase tracking-wider text-slate-500 bg-slate-950/60 border-b border-slate-800">
              <tr>
                <th className="py-3 px-5">Timestamp</th>
                <th className="py-3 px-5">Actor / User</th>
                <th className="py-3 px-5">Action</th>
                <th className="py-3 px-5">Module</th>
                <th className="py-3 px-5">Details / Payload</th>
                <th className="py-3 px-5">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {logs.map((l) => (
                <tr key={l.id} className="hover:bg-slate-800/40">
                  <td className="py-3.5 px-5 font-mono text-slate-400 text-[11px]">
                    {new Date(l.createdAt).toLocaleString("en-IN")}
                  </td>

                  <td className="py-3.5 px-5 font-bold text-white">
                    {l.userName}
                  </td>

                  <td className="py-3.5 px-5">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-brand-300 font-bold border border-slate-700">
                      {l.action}
                    </span>
                  </td>

                  <td className="py-3.5 px-5 text-slate-300 font-semibold">
                    {l.module}
                  </td>

                  <td className="py-3.5 px-5 font-mono text-[10px] text-slate-400 max-w-xs truncate">
                    {l.details || "—"}
                  </td>

                  <td className="py-3.5 px-5 font-mono text-slate-500 text-[11px]">
                    {l.ipAddress}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

