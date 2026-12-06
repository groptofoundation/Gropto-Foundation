"use client";

import type { WorkMediaItem } from "@/lib/site-config";

interface SocialWorkGalleryProps {
  items: WorkMediaItem[];
  eyebrow?: string;
  heading?: string;
}

export default function SocialWorkGallery({
  items,
  eyebrow = "Field Work Gallery",
  heading = "Photos & Videos of Our Social Work",
}: SocialWorkGalleryProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-white border-t border-[#0D1B2A]/5">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="mb-8">
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="section-title">{heading}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden shadow-xs border border-gray-200 bg-white flex flex-col"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                {item.type === "video" ? (
                  <video
                    src={item.url}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={item.title || item.caption || "Gropto Foundation social work"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
              </div>

              {(item.title || item.caption) && (
                <div className="p-4 space-y-1 flex-1 flex flex-col justify-between bg-white">
                  {item.title && (
                    <div className="text-xs font-extrabold text-[#0D1B2A]">{item.title}</div>
                  )}
                  {item.caption && (
                    <p className="text-xs text-gray-600 leading-snug">{item.caption}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
