import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import {
  Building2,
  FileCheck2,
  Handshake,
  DollarSign,
  Mail,
  Phone,
  Calendar,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminCsrPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const [enquiries, partners] = await Promise.all([
    prisma.partnerEnquiry.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.partnerOrganisation.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="min-h-full flex flex-col bg-white text-gray-900">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-10 pt-6 pb-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-7xl mx-auto w-full">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-[#EB5425]">
              Corporate Social Responsibility (PRD Section 11)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              CSR & Institutional Partnerships
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Section 135 compliance • MCA CSR-1 Registration • Customised MoU & Impact Reporting
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/partner"
              target="_blank"
              className="inline-flex items-center gap-2 bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
            >
              <Handshake className="w-3.5 h-3.5" />
              <span>Open Public CSR Form</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Scrollable Page Content */}
      <div className="flex-1 px-6 sm:px-10 py-6 max-w-7xl w-full mx-auto space-y-8">
        {/* Compliance Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-orange-50/60 border border-orange-200/80 space-y-1">
          <div className="text-[11px] font-bold text-gray-500 uppercase">Section 80G Tax Exemption</div>
          <div className="text-sm font-extrabold text-[#EB5425]">URN: AAATG7890PF20231</div>
          <div className="text-[10px] text-gray-500">Perpetual validity under IT Act</div>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-1">
          <div className="text-[11px] font-bold text-gray-500 uppercase">Section 12A Registration</div>
          <div className="text-sm font-extrabold text-emerald-700">URN: AAATG7890RE20220</div>
          <div className="text-[10px] text-gray-500">Income Tax Dept of India</div>
        </div>

        <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/80 space-y-1">
          <div className="text-[11px] font-bold text-gray-500 uppercase">MCA Form CSR-1</div>
          <div className="text-sm font-extrabold text-blue-700">Reg: CSR00098412</div>
          <div className="text-[10px] text-gray-500">Ministry of Corporate Affairs</div>
        </div>

        <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-200/80 space-y-1">
          <div className="text-[11px] font-bold text-gray-500 uppercase">DARPAN Portal NITI Aayog</div>
          <div className="text-sm font-extrabold text-purple-700">DL/2023/0345678</div>
          <div className="text-[10px] text-gray-500">Government of India Verified</div>
        </div>
      </div>

      {/* Inbound CSR Enquiries */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm space-y-4 p-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h3 className="font-extrabold text-base text-gray-900">
              Inbound CSR & Institutional Enquiries ({enquiries.length})
            </h3>
            <p className="text-xs text-gray-500">Submitted through the corporate partnership portal</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-700">
            <thead className="text-[11px] uppercase tracking-wider text-gray-500 bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">Company / Org</th>
                <th className="py-3 px-4">Contact Person</th>
                <th className="py-3 px-4">Sector & Interest</th>
                <th className="py-3 px-4">Budget Band</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400">
                    No inbound CSR enquiries yet. Forms submitted on /partner will appear here.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-orange-50/20">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-gray-900">{enq.orgName}</div>
                      <div className="text-[10px] text-gray-500">{enq.sector}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-gray-800">{enq.contactPerson}</div>
                      <div className="text-[10px] text-gray-500">{enq.email} • {enq.phone}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-orange-50 text-[#EB5425] text-[10px] font-bold">
                        {enq.interestArea}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {enq.budgetBand || "Flexible"}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 text-[11px]">
                      {new Date(enq.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Featured Corporate Partners */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-extrabold text-base text-gray-900">
          Empanelled Institutional & Corporate Partners ({partners.length})
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {partners.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between"
            >
              <div>
                <div className="font-bold text-sm text-gray-900">{p.name}</div>
                <div className="text-xs text-gray-500">{p.sector}</div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                MoU Active
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

