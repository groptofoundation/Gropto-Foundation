"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import {
  Award,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  ExternalLink,
  Search,
  CheckCircle2,
  X,
} from "lucide-react";

export default function AdminCertificatesPage() {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Revocation modal
  const [showRevokeModal, setShowRevokeModal] = useState(false);
  const [selectedCert, setSelectedCert] = useState<any>(null);
  const [revokeReason, setRevokeReason] = useState("");

  const loadCerts = () => {
    setLoading(true);
    fetch("/api/admin/certificates")
      .then((res) => res.json())
      .then((data) => {
        if (data.certificates) setCertificates(data.certificates);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCerts();
  }, []);

  const handleRevoke = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCert) return;

    try {
      const res = await fetch("/api/admin/certificates", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          certificateId: selectedCert.id,
          reason: revokeReason,
        }),
      });

      if (res.ok) {
        setShowRevokeModal(false);
        setSelectedCert(null);
        setRevokeReason("");
        loadCerts();
      }
    } catch {
      alert("Failed to revoke certificate");
    }
  };

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Credential Registry (PRD Section 10)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Tamper-Proof Certificates
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Cryptographic non-guessable tokens • Public verification endpoints • Revocation audit trail
          </p>
        </div>

        <Link
          href="/verify"
          target="_blank"
          className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5 text-brand-400" />
          <span>Test Public Verification Portal</span>
        </Link>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[11px] uppercase tracking-wider text-slate-500 bg-slate-950/60 border-b border-slate-800">
              <tr>
                <th className="py-3 px-5">Verification Token</th>
                <th className="py-3 px-5">Recipient</th>
                <th className="py-3 px-5">Role & Programme</th>
                <th className="py-3 px-5">Hours</th>
                <th className="py-3 px-5">Issued Date</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-500">
                    Loading credential registry...
                  </td>
                </tr>
              ) : certificates.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-500">
                    No certificates issued yet.
                  </td>
                </tr>
              ) : (
                certificates.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-800/40">
                    <td className="py-3.5 px-5 font-mono text-brand-400 font-bold">
                      <Link
                        href={`/verify/${c.token}`}
                        target="_blank"
                        className="hover:underline flex items-center gap-1"
                      >
                        <span>{c.token}</span>
                        <ExternalLink className="w-3 h-3 text-slate-500" />
                      </Link>
                    </td>

                    <td className="py-3.5 px-5 font-bold text-white">
                      {c.recipientName}
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="text-slate-200">{c.roleTitle}</div>
                      <div className="text-[10px] text-slate-500">{c.programmeName}</div>
                    </td>

                    <td className="py-3.5 px-5 font-bold text-slate-200">
                      {c.hoursServed} hrs
                    </td>

                    <td className="py-3.5 px-5 text-slate-400">
                      {formatDate(c.issueDate)}
                    </td>

                    <td className="py-3.5 px-5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          c.status === "ISSUED"
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {c.status === "ISSUED" ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>ISSUED</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-3 h-3" />
                            <span>REVOKED</span>
                          </>
                        )}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      {c.status === "ISSUED" ? (
                        <button
                          onClick={() => {
                            setSelectedCert(c);
                            setShowRevokeModal(true);
                          }}
                          className="text-[11px] font-bold text-red-400 hover:text-red-300 hover:underline"
                        >
                          Revoke
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500 italic">
                          Revoked: {c.revokeReason}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revocation Modal */}
      {showRevokeModal && selectedCert && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 animate-in zoom-in-95">
            <h3 className="font-extrabold text-lg text-white">
              Revoke Certificate Credential
            </h3>
            <p className="text-xs text-slate-400">
              Token: <span className="font-mono text-white">{selectedCert.token}</span> •
              Recipient: <span className="font-bold text-white">{selectedCert.recipientName}</span>
            </p>

            <form onSubmit={handleRevoke} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  Reason for Revocation (Mandatory audit log) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={revokeReason}
                  onChange={(e) => setRevokeReason(e.target.value)}
                  placeholder="e.g. Failure to complete minimum required volunteer hours."
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2 text-white"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRevokeModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-red-500 hover:bg-red-600 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Confirm Revocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

