import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import {
  BarChart3,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  FileSpreadsheet,
  Calendar,
  Layers,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminImpactPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const indicators = await prisma.impactIndicator.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="min-h-full flex flex-col bg-white text-gray-900">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-10 pt-6 pb-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-7xl mx-auto w-full">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-[#EB5425]">
              Evidence & Quantitative Indicators (PRD Section 10)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              Impact Metrics & Verification
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Immutable tracking • Geo-tagged distribution logs • Target vs Actual performance
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/impact"
              target="_blank"
              className="inline-flex items-center gap-2 bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>View Public Impact Page</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Scrollable Page Content */}
      <div className="flex-1 px-6 sm:px-10 py-6 max-w-7xl w-full mx-auto space-y-6">
        {/* Impact Indicators Table */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm space-y-4 p-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-extrabold text-base text-gray-900">
                Verified Impact Indicators ({indicators.length})
              </h3>
              <p className="text-xs text-gray-500">Audited metrics displayed across public dashboard and donor reports</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {indicators.map((ind) => {
              const pct = Math.min(Math.round((ind.actual / ind.target) * 100), 100);
              return (
                <div
                  key={ind.id}
                  className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-50 text-[#EB5425]">
                      {ind.reportingPeriod}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      VERIFIED
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-gray-500">{ind.metric}</div>
                    <div className="text-2xl font-extrabold text-gray-900 mt-0.5">
                      {ind.actual.toLocaleString("en-IN")}{ind.unit}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-gray-500 font-medium">
                      <span>Target: {ind.target.toLocaleString("en-IN")}{ind.unit}</span>
                      <span className="font-bold text-gray-900">{pct}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-[#EB5425] h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100 text-[10px] text-gray-400 space-y-0.5">
                    <div>Source: <span className="text-gray-600 font-medium">{ind.evidenceSource}</span></div>
                    <div>Verifier: <span className="text-gray-600 font-medium">{ind.verifier}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

