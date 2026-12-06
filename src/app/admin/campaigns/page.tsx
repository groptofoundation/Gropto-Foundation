"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import {
  Heart,
  Plus,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "Nutrition",
    goalAmount: "500000",
    description: "",
    useOfFunds: "",
    image: "",
  });

  const loadCampaigns = () => {
    setLoading(true);
    fetch("/api/admin/campaigns")
      .then((res) => res.json())
      .then((data) => {
        if (data.campaigns) setCampaigns(data.campaigns);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setShowAddModal(false);
        setForm({
          title: "",
          slug: "",
          category: "Nutrition",
          goalAmount: "500000",
          description: "",
          useOfFunds: "",
          image: "",
        });
        loadCampaigns();
      }
    } catch {
      alert("Error creating campaign");
    }
  };

  return (
    <div className="min-h-full flex flex-col bg-white text-gray-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-10 pt-6 pb-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-7xl mx-auto w-full">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-[#EB5425]">
              Fundraising Strategy & Campaigns
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              Campaigns & Goals
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Server-computed progress • Zero client tampering • Use of funds transparency
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Launch New Campaign</span>
          </button>
        </div>
      </header>

      {/* Scrollable Page Content */}
      <div className="flex-1 px-6 sm:px-10 py-6 max-w-7xl w-full mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((c) => (
          <div
            key={c.id}
            className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-sm hover:border-orange-200 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-[#EB5425] uppercase tracking-wider text-[10px] bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                  {c.category}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                  {c.status}
                </span>
              </div>

              <h3 className="font-extrabold text-base text-gray-900 leading-snug">
                {c.title}
              </h3>
              <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                {c.description}
              </p>

              {/* Server-Verified Progress */}
              <div className="mt-5 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-[#EB5425]">
                    {formatCurrency(c.verifiedRaised)}
                    <span className="font-normal text-gray-500"> raised</span>
                  </span>
                  <span className="text-gray-900 font-extrabold">{c.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#EB5425] rounded-full transition-all duration-500"
                    style={{ width: `${c.progress}%` }}
                  ></div>
                </div>
                <div className="text-[11px] text-gray-400 text-right">
                  Target: {formatCurrency(c.goalAmount)}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <Link
                href={`/campaigns/${c.slug}`}
                target="_blank"
                className="text-xs font-bold text-gray-600 hover:text-[#EB5425] flex items-center gap-1"
              >
                <span>View Public Page</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Add Campaign Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 border border-gray-200 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-extrabold text-lg text-gray-900">Launch Campaign</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                      slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                  >
                    <option value="Nutrition">Nutrition</option>
                    <option value="Education">Education</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Disaster Relief">Disaster Relief</option>
                    <option value="Livelihood">Livelihood</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Goal (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.goalAmount}
                    onChange={(e) => setForm({ ...form, goalAmount: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-gray-900"
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Verifiable Use of Funds Breakdown (Mandatory PRD Section 9) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.useOfFunds}
                  onChange={(e) => setForm({ ...form, useOfFunds: e.target.value })}
                  placeholder="e.g. 75% Meals Provisioning | 15% Distribution Vans | 10% Pediatric Screenings"
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-gray-900"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs py-3 rounded-xl transition-all shadow-sm"
                >
                  Publish Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
