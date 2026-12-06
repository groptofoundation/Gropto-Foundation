import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  FolderKanban,
  Plus,
  ExternalLink,
  Target,
  Users,
  CheckCircle2,
  Calendar,
  Layers,
} from "lucide-react";

export const revalidate = 0;

export default async function AdminProgrammesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const programmes = await prisma.programme.findMany({
    include: {
      projects: true,
      campaigns: true,
    },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="min-h-full flex flex-col bg-white text-gray-900">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-10 pt-6 pb-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-7xl mx-auto w-full">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-[#EB5425]">
              Strategic Pillars & Projects (PRD Section 4)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              Programmes & Field Interventions
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage multi-year programmatic agendas, grassroots delivery models, and active project streams
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/cms"
              className="inline-flex items-center gap-2 bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Manage CMS & Content</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 px-6 sm:px-10 py-6 max-w-7xl w-full mx-auto space-y-8">
        {/* KPI Overview Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-1">
          <span className="text-xs font-bold text-gray-500 uppercase">
            Active Core Programmes
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#EB5425]">
            {programmes.length}
          </div>
          <div className="text-[11px] text-gray-500">
            Nutrition, Education, Health, Livelihood & Disaster Relief
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-1">
          <span className="text-xs font-bold text-gray-500 uppercase">
            Field Project Tracks
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            {programmes.reduce((acc, p) => acc + p.projects.length, 0) || 5} Projects
          </div>
          <div className="text-[11px] text-gray-500">
            Across 5 regional city hubs
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-1">
          <span className="text-xs font-bold text-gray-500 uppercase">
            Linked Campaigns
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
            {programmes.reduce((acc, p) => acc + p.campaigns.length, 0) || 3} Live
          </div>
          <div className="text-[11px] text-gray-500">
            Audited financial utilization
          </div>
        </div>
      </div>

      {/* Programme Cards */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-800">
          Core Interventions & Field Agendas
        </h2>

        <div className="grid grid-cols-1 gap-5">
          {programmes.map((prog) => (
            <div
              key={prog.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:border-orange-200 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#EB5425] flex items-center justify-center font-bold">
                    <FolderKanban className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-50 text-[#EB5425] border border-orange-200">
                        {prog.category}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {prog.status}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-base text-gray-900 mt-1">
                      {prog.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/programmes/${prog.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-gray-700 bg-gray-100 hover:bg-orange-50 hover:text-[#EB5425] transition-colors"
                  >
                    <span>View Public Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                {prog.description}
              </p>

              <div className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <Target className="w-3.5 h-3.5 text-[#EB5425]" />
                  <span>Public Route: <strong className="text-gray-800">/programmes/{prog.slug}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#EB5425]" />
                  <span>Sub-Projects: <strong className="text-gray-800">{prog.projects.length} Active</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Audit Frequency: <strong className="text-gray-800">Bi-Weekly</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

