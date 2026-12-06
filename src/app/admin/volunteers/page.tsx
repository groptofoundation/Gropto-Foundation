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
    <div className="min-h-full flex flex-col bg-white text-gray-900">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-10 pt-6 pb-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-7xl mx-auto w-full">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-[#EB5425]">
              Talent & Community Action
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              Volunteer & Intern Applications
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Application screening pipeline • Verified service hours • Certificate credentialing
            </p>
          </div>
        </div>
      </header>

      {/* Scrollable Page Content */}
      <div className="flex-1 px-6 sm:px-10 py-6 max-w-7xl w-full mx-auto space-y-6">

      {/* Applications Table */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-700">
            <thead className="text-[11px] uppercase tracking-wider text-gray-500 bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="py-3 px-5">Applicant</th>
                <th className="py-3 px-5">Location & Skills</th>
                <th className="py-3 px-5">Availability</th>
                <th className="py-3 px-5">Stage</th>
                <th className="py-3 px-5">Hours</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-400">
                    Loading applications...
                  </td>
                </tr>
              ) : applications.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-400">
                    No volunteer applications found.
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app.id} className="hover:bg-orange-50/20">
                    <td className="py-3.5 px-5">
                      <div className="font-bold text-gray-900">{app.applicantName}</div>
                      <div className="text-[10px] text-gray-400">{app.email}</div>
                      <div className="text-[10px] text-gray-400">{app.phone}</div>
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="text-gray-800 font-semibold flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#EB5425]" />
                        <span>{app.preferredLocation}</span>
                      </div>
                      <div className="text-[11px] text-gray-500 truncate max-w-xs">
                        {app.skills}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 text-gray-600">
                      {app.availability}
                    </td>

                    <td className="py-3.5 px-5">
                      <select
                        value={app.stage}
                        onChange={(e) => handleUpdateStage(app.id, e.target.value)}
                        className="bg-gray-50 border border-gray-200 text-[11px] font-bold text-gray-800 rounded-lg px-2 py-1"
                      >
                        <option value="NEW">NEW</option>
                        <option value="SCREENING">SCREENING</option>
                        <option value="SHORTLISTED">SHORTLISTED</option>
                        <option value="APPROVED">APPROVED</option>
                        <option value="REJECTED">REJECTED</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-5 font-bold text-gray-900">
                      {app.hoursServed} hrs
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      {app.certificate ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[10px] font-bold border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{app.certificate.token}</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleOpenCertModal(app)}
                          className="inline-flex items-center gap-1 bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-[11px] px-3 py-1.5 rounded-lg shadow-sm transition-all"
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
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 border border-gray-200 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-extrabold text-lg text-gray-900">
                Generate Tamper-Proof Certificate
              </h3>
              <button
                onClick={() => setShowCertModal(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Generates a cryptographically unique token (GRP-CRT-XXXX-XXXX) verifiable on
              groptofoundation.org/verify.
            </p>

            <form onSubmit={handleIssueCertificate} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Recipient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={certForm.recipientName}
                  onChange={(e) =>
                    setCertForm({ ...certForm, recipientName: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Volunteer Role Title *
                </label>
                <input
                  type="text"
                  required
                  value={certForm.roleTitle}
                  onChange={(e) =>
                    setCertForm({ ...certForm, roleTitle: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Programme Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={certForm.programmeName}
                    onChange={(e) =>
                      setCertForm({ ...certForm, programmeName: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Verified Hours Served *
                  </label>
                  <input
                    type="number"
                    required
                    value={certForm.hoursServed}
                    onChange={(e) =>
                      setCertForm({ ...certForm, hoursServed: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900 font-bold"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs py-3 rounded-xl transition-all shadow-sm"
                >
                  Generate Token & Issue Certificate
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
