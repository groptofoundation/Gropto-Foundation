import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PublicLayout from "@/components/PublicLayout";
import { MapPin, Phone, Mail, User, ArrowRight, Sparkles } from "lucide-react";

export const revalidate = 60;

export default async function LocationsIndexPage() {
  const locations = await prisma.location.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <PublicLayout>
      <div className="bg-gray-50/70 min-h-screen py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              National Footprint
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mt-2">
              City Chapters Across India
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Gropto Foundation mobilizes localized community kitchens, learning centers, and emergency
              response units in 5 key metropolitan hubs. Explore your city's chapter below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="bg-white rounded-3xl p-7 border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                      {loc.state}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-gray-900">{loc.name}</h3>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                    {loc.address}
                  </p>

                  <div className="mt-6 pt-4 border-t border-gray-100 space-y-2 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-brand-500" />
                      <span>Chapter Lead: {loc.leadPerson || "Zonal Director"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-brand-500" />
                      <span>{loc.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-brand-500" />
                      <span>{loc.email}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-brand-500 text-white font-bold text-xs py-3 rounded-xl transition-colors"
                  >
                    <span>View Chapter Activities</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

