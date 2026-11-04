import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Settings, ShieldAlert, CreditCard, Building, CheckCircle2 } from "lucide-react";

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const settingsList = await prisma.setting.findMany();
  const settingsMap = settingsList.reduce((acc, s) => {
    acc[s.key] = s.value;
    return acc;
  }, {} as Record<string, string>);

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            System Configuration (PRD Section 16 & 27)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Platform Settings & Integrations
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Payment gateway parameters • Compliance badges safeguard • Organization contacts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Compliance Guard (PRD Section 9 & 27) */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <ShieldAlert className="w-5 h-5" />
            <span>Compliance Badges Safeguard (Section 9)</span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Per PRD v2.0 instruction: Do not display 80G, 12A, CSR-1, or NGO Darpan badges on the
            public website until the Foundation supplies verified statutory documentation.
          </p>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="font-bold text-xs text-white">Public Compliance Badges</div>
              <div className="text-[11px] text-slate-500">Currently: Disabled by default</div>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 font-mono text-xs font-bold border border-slate-700">
              {settingsMap["compliance_badges_enabled"] === "true" ? "ACTIVE" : "DISABLED (SAFE)"}
            </span>
          </div>
        </div>

        {/* Payment Gateway Mode */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-brand-400 font-bold text-sm">
            <CreditCard className="w-5 h-5" />
            <span>Payment Gateway Setup (Section 16)</span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Razorpay / Cashfree hosted checkout integration. In Sandbox mode, mock transactions
            are signed and verified server-to-server.
          </p>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-white">Active Provider</div>
                <div className="text-[11px] text-slate-500">Provider-hosted checkout</div>
              </div>
              <span className="font-bold text-xs text-brand-400 uppercase">
                {settingsMap["gateway_provider"] || "Razorpay"}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-white">Gateway Mode</div>
                <div className="text-[11px] text-slate-500">Webhook signature testing</div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase border border-emerald-500/30">
                {settingsMap["gateway_mode"] || "SANDBOX"}
              </span>
            </div>
          </div>
        </div>

        {/* Verified Headquarters Contact */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Building className="w-5 h-5 text-brand-400" />
            <span>Official Foundation Contact Details</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 font-semibold">Official Helpline</span>
              <div className="font-bold text-white text-sm mt-1">
                {settingsMap["contact_phone"]}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 font-semibold">Contact Email</span>
              <div className="font-bold text-white text-sm mt-1">
                {settingsMap["contact_email"]}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 font-semibold">WhatsApp Desk</span>
              <div className="font-bold text-emerald-400 text-sm mt-1">
                {settingsMap["contact_whatsapp"]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

