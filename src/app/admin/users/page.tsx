import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ShieldAlert, UserCheck, Lock, CheckCircle2 } from "lucide-react";

export const revalidate = 0;

export default async function AdminUsersPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/admin/login");

  const users = await prisma.user.findMany({
    include: { role: true },
    orderBy: { createdAt: "asc" },
  });

  const roles = await prisma.role.findMany();

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Access Control & RBAC (PRD Section 15)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Users & 5 Role Profiles
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Launch configuration: 5 named users • Strict backend route enforcement
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[11px] uppercase tracking-wider text-slate-500 bg-slate-950/60 border-b border-slate-800">
              <tr>
                <th className="py-3 px-5">Staff Member</th>
                <th className="py-3 px-5">Role Profile</th>
                <th className="py-3 px-5">Functional Scope (PRD Section 15)</th>
                <th className="py-3 px-5">Account Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="py-4 px-5">
                    <div className="font-bold text-white text-sm">{u.name}</div>
                    <div className="text-slate-500 font-mono text-[11px] mt-0.5">{u.email}</div>
                  </td>

                  <td className="py-4 px-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-500/10 text-brand-300 border border-brand-500/30 font-bold text-xs">
                      <Lock className="w-3 h-3 text-brand-400" />
                      <span>{u.role.label}</span>
                    </span>
                  </td>

                  <td className="py-4 px-5 max-w-md">
                    <div className="text-slate-300 leading-relaxed text-xs">
                      {u.role.description}
                    </div>
                  </td>

                  <td className="py-4 px-5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{u.status}</span>
                    </span>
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

