"use client";

import { useState, useEffect } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  HeartHandshake,
  Search,
  Plus,
  Download,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

export default function AdminDonationsPage() {
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState<any>(null);
  const [refundReason, setRefundReason] = useState("");

  const [offlineForm, setOfflineForm] = useState({
    donorName: "",
    donorEmail: "",
    donorPhone: "",
    donorPan: "",
    amount: "",
    paymentMode: "OFFLINE_CHEQUE",
    campaignId: "",
  });

  const loadDonations = () => {
    setLoading(true);
    fetch("/api/admin/donations")
      .then((res) => res.json())
      .then((data) => {
        if (data.donations) setDonations(data.donations);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadDonations();
  }, []);

  const handleRecordOffline = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "OFFLINE_ENTRY",
          ...offlineForm,
        }),
      });

      if (res.ok) {
        setShowOfflineModal(false);
        setOfflineForm({
          donorName: "",
          donorEmail: "",
          donorPhone: "",
          donorPan: "",
          amount: "",
          paymentMode: "OFFLINE_CHEQUE",
          campaignId: "",
        });
        loadDonations();
      }
    } catch (err) {
      alert("Error recording offline donation");
    }
  };

  const handleProcessRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDonation) return;

    try {
      const res = await fetch("/api/admin/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "REFUND",
          donationId: selectedDonation.id,
          reason: refundReason,
        }),
      });

      if (res.ok) {
        setShowRefundModal(false);
        setSelectedDonation(null);
        setRefundReason("");
        loadDonations();
      }
    } catch {
      alert("Error processing refund");
    }
  };

  const filteredDonations = donations.filter((d) => {
    const matchesStatus = filterStatus === "ALL" || d.status === filterStatus;
    const matchesSearch =
      d.donorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.publicRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.donorEmail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalVerified = donations
    .filter((d) => d.status === "SUCCESSFUL")
    .reduce((acc, d) => acc + d.amount, 0);

  const exportCSV = () => {
    const headers = "Reference,Receipt,Donor Name,Email,Phone,Amount,Status,Mode,Date\n";
    const rows = filteredDonations
      .map(
        (d) =>
          `"${d.publicRef}","${d.receiptNumber || ""}","${d.donorName}","${d.donorEmail}","${d.donorPhone}",${d.amount},"${d.status}","${d.paymentMode}","${d.createdAt}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gropto-donations-export-${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs uppercase font-extrabold tracking-wider text-brand-400">
            Financial Ledger & Reconciliation
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Donation Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Server-verified transactions • Maker/checker offline approvals • Signed webhooks
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setShowOfflineModal(true)}
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record Offline Gift</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">
            Net Verified Donations
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
            {formatCurrency(totalVerified)}
          </div>
          <div className="text-[11px] text-slate-500">
            Audited & reconciled across gateways
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">
            Total Transactions
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {donations.length}
          </div>
          <div className="text-[11px] text-slate-500">
            {donations.filter((d) => d.status === "SUCCESSFUL").length} cleared,{" "}
            {donations.filter((d) => d.status === "REFUNDED").length} refunded
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">
            Receipt Protocol
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-brand-400">
            Sequential
          </div>
          <div className="text-[11px] text-slate-500">
            Non-sequential public tokens active
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by donor, token or email..."
            className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 text-xs text-white focus:border-brand-500 focus:ring-brand-500"
          />
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto overflow-x-auto">
          {["ALL", "SUCCESSFUL", "PENDING", "REFUNDED"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                filterStatus === st
                  ? "bg-brand-500 text-white"
                  : "bg-slate-900 hover:bg-slate-800 text-slate-400"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Donations Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[11px] uppercase tracking-wider text-slate-500 bg-slate-950/60 border-b border-slate-800">
              <tr>
                <th className="py-3 px-5">Public Token</th>
                <th className="py-3 px-5">Donor Details</th>
                <th className="py-3 px-5">Campaign / Fund</th>
                <th className="py-3 px-5">Amount</th>
                <th className="py-3 px-5">Mode & Proof</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-500">
                    Loading financial ledger...
                  </td>
                </tr>
              ) : filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-500">
                    No donation records matching current filters.
                  </td>
                </tr>
              ) : (
                filteredDonations.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-800/40">
                    <td className="py-3.5 px-5 font-mono text-slate-400 font-semibold">
                      {d.publicRef}
                      {d.receiptNumber && (
                        <div className="text-[10px] text-slate-500 font-normal">
                          {d.receiptNumber}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-bold text-white">{d.donorName}</div>
                      <div className="text-[10px] text-slate-500">{d.donorEmail}</div>
                      <div className="text-[10px] text-slate-500">{d.donorPhone}</div>
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-slate-200">
                        {d.campaign?.title || "General Foundation Fund"}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 font-extrabold text-sm text-brand-400">
                      {formatCurrency(d.amount)}
                    </td>

                    <td className="py-3.5 px-5 text-slate-400">
                      <div>{d.paymentMode}</div>
                      {d.offlineApproved && (
                        <span className="text-[10px] text-emerald-400">
                          Approved by {d.offlineApprovedBy}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          d.status === "SUCCESSFUL"
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : d.status === "REFUNDED"
                            ? "bg-red-500/20 text-red-400 border border-red-500/30"
                            : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      {d.status === "SUCCESSFUL" && (
                        <button
                          onClick={() => {
                            setSelectedDonation(d);
                            setShowRefundModal(true);
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400 hover:text-red-300 hover:underline"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Refund</span>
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

      {/* Record Offline Donation Modal */}
      {showOfflineModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-lg text-white">
                Record Offline Donation (Maker/Checker)
              </h3>
              <button
                onClick={() => setShowOfflineModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordOffline} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  Donor Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={offlineForm.donorName}
                  onChange={(e) =>
                    setOfflineForm({ ...offlineForm, donorName: e.target.value })
                  }
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={offlineForm.donorEmail}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, donorEmail: e.target.value })
                    }
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={offlineForm.donorPhone}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, donorPhone: e.target.value })
                    }
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">
                    Amount (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    value={offlineForm.amount}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, amount: e.target.value })
                    }
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white font-bold"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">
                    Payment Mode
                  </label>
                  <select
                    value={offlineForm.paymentMode}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, paymentMode: e.target.value })
                    }
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-white"
                  >
                    <option value="OFFLINE_CHEQUE">Bank Cheque / Draft</option>
                    <option value="OFFLINE_BANK">NEFT / RTGS Wire Transfer</option>
                    <option value="OFFLINE_CASH">Direct Cash Receipt</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md"
                >
                  Verify & Create Receipt Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Process Refund Modal */}
      {showRefundModal && selectedDonation && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 animate-in zoom-in-95">
            <h3 className="font-extrabold text-lg text-white">
              Process Donation Refund
            </h3>
            <p className="text-xs text-slate-400">
              Ref: <span className="font-mono text-white">{selectedDonation.publicRef}</span> •{" "}
              Amount:{" "}
              <span className="font-bold text-white">
                {formatCurrency(selectedDonation.amount)}
              </span>
            </p>

            <form onSubmit={handleProcessRefund} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  Reason for Refund (Mandatory audit trail) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  placeholder="e.g. Duplicate transaction reported by donor or erroneous amount."
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2 text-white"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRefundModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-red-500 hover:bg-red-600 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Confirm & Log Refund
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

