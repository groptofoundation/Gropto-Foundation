import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import {
  FileText,
  FolderKanban,
  Star,
  MapPin,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminCmsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const programmes = await prisma.programme.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const testimonials = await prisma.testimonial.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const locations = await prisma.location.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Website Content Management System (PRD Section 8)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            CMS & Public Pages
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Programmes, testimonials, city templates, and public announcements
          </p>
        </div>
      </div>

      {/* Grid of Managed CMS Domains */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Managed Programmes */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <FolderKanban className="w-4 h-4 text-brand-400" />
              <h3 className="font-extrabold text-base text-white">Focus Programmes ({programmes.length})</h3>
            </div>
          </div>

          <div className="space-y-3">
            {programmes.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-xs text-white">{p.title}</div>
                  <div className="text-[11px] text-slate-400">Category: {p.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    {p.status}
                  </span>
                  <Link
                    href={`/programmes/${p.slug}`}
                    target="_blank"
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Managed City Locations */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-400" />
              <h3 className="font-extrabold text-base text-white">City Chapters ({locations.length})</h3>
            </div>
          </div>

          <div className="space-y-3">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-xs text-white">{loc.name}</div>
                  <div className="text-[11px] text-slate-400">{loc.state} • Lead: {loc.leadPerson}</div>
                </div>
                <Link
                  href={`/locations/${loc.slug}`}
                  target="_blank"
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-400" />
            <h3 className="font-extrabold text-base text-white">Approved Testimonials & Reviews</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between"
            >
              <p className="text-xs text-slate-300 italic">"{t.reviewText}"</p>
              <div className="pt-2 border-t border-slate-800 text-[11px]">
                <div className="font-bold text-white">{t.reviewerName}</div>
                <div className="text-brand-400">{t.roleOrTitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

