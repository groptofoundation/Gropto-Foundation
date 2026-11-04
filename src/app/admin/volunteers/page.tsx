"use client";

import { useState, useEffect } from "react";
import { formatDate } from "@/lib/utils";
import {
  UserCheck,
  Award,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  X,
} from "lucide-react";

export default function AdminVolunteersPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Certificate Modal State
  const [showCertModal, setShowCertModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [certForm, setCertForm] = useState({
    recipientName: "",
    roleTitle: "",
    programmeName: "",
    hoursServed: "36",
  });

  const loadApps = () => {
    setLoading(true);
    fetch("/api/admin/volunteers")
      .then((res) => res.json())
      .then((data) => {
        if (data.applications) setApplications(data.applications);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadApps();
  }, []);

  const handleUpdateStage = async (applicationId: string, stage: string) => {
    try {
      const res = await fetch("/api/admin/volunteers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, stage }),
      });
      if (res.ok) {
        setApplications((prev) =>
          prev.map((a) => (a.id === applicationId ? { ...a, stage } : a))
        );
      }
    } catch {
      alert("Failed to update status");
    }
  };

  const handleOpenCertModal = (app: any) => {
    setSelectedApp(app);
    setCertForm({
      recipientName: app.applicantName,
      roleTitle: app.opportunity?.title || "Community Field Volunteer",
      programmeName: "Mission Poshan & Shiksha Setu",
      hoursServed: app.hoursServed > 0 ? String(app.hoursServed) : "48",
    });
    setShowCertModal(true);
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: selectedApp?.id,
          ...certForm,
        }),
      });

      if (res.ok) {
        setShowCertModal(false);
        alert("Tamper-proof Certificate Issued Successfully!");
        loadApps();
      }
    } catch {
      alert("Failed to issue certificate");
    }
  };

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Talent & Community Action
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Volunteer & Intern Applications
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Application screening pipeline • Verified service hours • Certificate credentialing
          </p>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[11px] uppercase tracking-wider text-slate-500 bg-slate-950/60 border-b border-slate-800">
              <tr>
                <th className="py-3 px-5">Applicant</th>
                <th className="py-3 px-5">Location & Skills</th>
                <th className="py-3 px-5">Availability</th>
                <th className="py-3 px-5">Stage</th>
                <th className="py-3 px-5">Hours</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-500">
                    Loading applications...
                  </td>
                </tr>
              ) : applications.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-500">
                    No volunteer applications found.
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-800/40">
                    <td className="py-3.5 px-5">
                      <div className="font-bold text-white">{app.applicantName}</div>
                      <div className="text-[10px] text-slate-500">{app.email}</div>
                      <div className="text-[10px] text-slate-500">{app.phone}</div>
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="text-slate-200 font-semibold flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-brand-400" />
                        <span>{app.preferredLocation}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate max-w-xs">
                        {app.skills}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 text-slate-300">
                      {app.availability}
                    </td>

                    <td className="py-3.5 px-5">
                      <select
                        value={app.stage}
                        onChange={(e) => handleUpdateStage(app.id, e.target.value)}
                        className="bg-slate-950 border border-slate-800 text-[11px] font-bold text-slate-200 rounded-lg px-2 py-1"
                      >
                        <option value="NEW">NEW</option>
                        <option value="SCREENING">SCREENING</option>
                        <option value="SHORTLISTED">SHORTLISTED</option>
                        <option value="APPROVED">APPROVED</option>
                        <option value="REJECTED">REJECTED</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-5 font-bold text-white">
                      {app.hoursServed} hrs
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      {app.certificate ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{app.certificate.token}</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleOpenCertModal(app)}
                          className="inline-flex items-center gap-1 bg-brand-500 hover:bg-brand-600 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg shadow-sm transition-all"
                        >
                          <Award className="w-3 h-3" />
                          <span>Issue Certificate</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Certificate Issuance Modal */}
      {showCertModal && selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-lg text-white">
                Generate Tamper-Proof Certificate
              </h3>
              <button
                onClick={() => setShowCertModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Generates a cryptographically unique token (GRP-CRT-XXXX-XXXX) verifiable on
              groptofoundation.org/verify.
            </p>

            <form onSubmit={handleIssueCertificate} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  Recipient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={certForm.recipientName}
                  onChange={(e) =>
                    setCertForm({ ...certForm, recipientName: e.target.value })
                  }
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  Volunteer Role Title *
                </label>
                <input
                  type="text"
                  required
                  value={certForm.roleTitle}
                  onChange={(e) =>
                    setCertForm({ ...certForm, roleTitle: e.target.value })
                  }
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">
                    Programme Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={certForm.programmeName}
                    onChange={(e) =>
                      setCertForm({ ...certForm, programmeName: e.target.value })
                    }
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">
                    Verified Hours Served *
                  </label>
                  <input
                    type="number"
                    required
                    value={certForm.hoursServed}
                    onChange={(e) =>
                      setCertForm({ ...certForm, hoursServed: e.target.value })
                    }
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white font-bold"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md"
                >
                  Generate Token & Issue Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

