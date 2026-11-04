import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";
import {
  HeartHandshake,
  Heart,
  Users2,
  UserCheck,
  TrendingUp,
  ShieldCheck,
  Plus,
  ArrowRight,
  Clock,
  Award,
} from "lucide-react";

export const revalidate = 0; // Always fresh in admin

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/admin/login");
  }

  // 1. Calculate Aggregate Financials strictly from server (PRD Section 9)
  const successfulDonations = await prisma.donation.findMany({
    where: { status: "SUCCESSFUL" },
    select: { amount: true },
  });
  const totalVerifiedRaised = successfulDonations.reduce((acc, d) => acc + d.amount, 0);

  // 2. Count Active Campaigns
  const activeCampaignsCount = await prisma.campaign.count({
    where: { status: "ACTIVE" },
  });

  // 3. Count Volunteer Applications
  const volunteerAppsCount = await prisma.volunteerApplication.count();

  // 4. Count CRM Leads & pipeline total
  const crmLeads = await prisma.crmLead.findMany({
    select: { estimatedValue: true, stage: true },
  });
  const pipelineValue = crmLeads.reduce((acc, l) => acc + (l.estimatedValue || 0), 0);

  // 5. Recent 5 Donations
  const recentDonations = await prisma.donation.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { campaign: true },
  });

  // 6. Recent 5 CRM Leads
  const recentLeads = await prisma.crmLead.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { contact: true },
  });

  // 7. Recent 5 Audit Logs
  const recentLogs = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Operations & Governance
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Welcome, {user.name}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Role: <span className="font-semibold text-slate-200">{user.roleLabel}</span> •
            Platform Status: <span className="text-emerald-400 font-semibold">Active & Audited</span>
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/admin/donations"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record Offline Gift</span>
          </Link>
          <Link
            href="/verify"
            target="_blank"
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
          >
            <Award className="w-3.5 h-3.5 text-brand-400" />
            <span>Verify Token</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Verified Donations
            </span>
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {formatCurrency(totalVerifiedRaised)}
          </div>
          <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Net of verified refunds</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Active Appeals
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {activeCampaignsCount} Live
          </div>
          <div className="text-[11px] text-slate-400">
            Real-time server progress tracking
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Volunteer Pipeline
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {volunteerAppsCount} Applications
          </div>
          <div className="text-[11px] text-slate-400">
            Across 5 regional city hubs
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              CSR & Leads Value
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Users2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {formatCurrency(pipelineValue)}
          </div>
          <div className="text-[11px] text-slate-400">
            {crmLeads.length} active leads in pipeline
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recent Donations & Recent CRM Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Donations Table */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="font-extrabold text-base text-white">Recent Transactions</h3>
              <p className="text-xs text-slate-400">Verified server-logged incoming donations</p>
            </div>
            <Link
              href="/admin/donations"
              className="text-xs font-bold text-brand-400 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="py-2.5">Donor</th>
                  <th className="py-2.5">Reference</th>
                  <th className="py-2.5">Amount</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5">Mode</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {recentDonations.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-800/40">
                    <td className="py-3">
                      <div className="font-bold text-white">{d.donorName}</div>
                      <div className="text-[10px] text-slate-500">{d.donorEmail}</div>
                    </td>
                    <td className="py-3 font-mono text-[11px] text-slate-400">{d.publicRef}</td>
                    <td className="py-3 font-bold text-brand-400">
                      {formatCurrency(d.amount)}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          d.status === "SUCCESSFUL"
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="py-3 text-[11px] text-slate-400">{d.paymentMode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: CRM Leads & Inquiries */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="font-extrabold text-base text-white">Active CRM Leads</h3>
              <p className="text-xs text-slate-400">CSR, volunteer and donor pipeline</p>
            </div>
            <Link
              href="/admin/crm"
              className="text-xs font-bold text-brand-400 hover:underline flex items-center gap-1"
            >
              <span>Kanban</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentLeads.map((lead) => (
              <div
                key={lead.id}
                className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-xs text-white truncate max-w-xs">
                    {lead.title}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {lead.contact.name} • {lead.contact.organization || lead.source}
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-brand-500/10 text-brand-400 border border-brand-500/20">
                  {lead.stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Audit Log Inspection (PRD Section 15 & 19) */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-extrabold text-base text-white">Immutable Audit Trail</h3>
            <p className="text-xs text-slate-400">Security and governance log of platform actions</p>
          </div>
          <Link
            href="/admin/audit"
            className="text-xs font-bold text-brand-400 hover:underline flex items-center gap-1"
          >
            <span>Full Audit Log</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-2">
          {recentLogs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-slate-500 text-[11px]">
                  {new Date(log.createdAt).toLocaleTimeString("en-IN")}
                </span>
                <span className="font-bold text-slate-200">{log.userName}</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-brand-300">
                  {log.action}
                </span>
                <span className="text-slate-400">{log.module}</span>
              </div>
              <div className="text-[11px] font-mono text-slate-500">IP: {log.ipAddress}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

