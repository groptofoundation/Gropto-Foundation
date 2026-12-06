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
    <div className="min-h-full flex flex-col bg-white text-gray-900">
      {/* Sticky Header with Actions & Search/Filters */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-10 pt-6 pb-4 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-[#EB5425]">
              Financial Ledger & Reconciliation
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              Donation Management
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Server-verified transactions • Maker/checker offline approvals • Signed webhooks
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={exportCSV}
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs px-4 py-2.5 rounded-xl border border-gray-200 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => setShowOfflineModal(true)}
              className="inline-flex items-center gap-2 bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Offline Gift</span>
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by donor, token or email..."
              className="w-full rounded-xl bg-white border border-gray-200 pl-10 pr-4 py-2 text-xs text-gray-900 focus:border-[#EB5425] focus:ring-[#EB5425]"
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
                    ? "bg-[#EB5425] text-white shadow-xs"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Scrollable Content Section */}
      <div className="flex-1 px-6 sm:px-10 py-6 max-w-7xl w-full mx-auto space-y-6">
        {/* Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-1">
            <span className="text-xs font-bold text-gray-500 uppercase">
              Net Verified Donations
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
              {formatCurrency(totalVerified)}
            </div>
            <div className="text-[11px] text-gray-400">
              Audited & reconciled across gateways
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-1">
            <span className="text-xs font-bold text-gray-500 uppercase">
              Total Transactions
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              {donations.length}
            </div>
            <div className="text-[11px] text-gray-400">
              {donations.filter((d) => d.status === "SUCCESSFUL").length} cleared,{" "}
              {donations.filter((d) => d.status === "REFUNDED").length} refunded
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-1">
            <span className="text-xs font-bold text-gray-500 uppercase">
              Receipt Protocol
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#EB5425]">
              Sequential
            </div>
            <div className="text-[11px] text-gray-400">
              Non-sequential public tokens active
            </div>
          </div>
        </div>

      {/* Donations Table */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-700">
            <thead className="text-[11px] uppercase tracking-wider text-gray-500 bg-gray-50 border-b border-gray-200">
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
            <tbody className="divide-y divide-gray-100 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-400">
                    Loading financial ledger...
                  </td>
                </tr>
              ) : filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-400">
                    No donation records matching current filters.
                  </td>
                </tr>
              ) : (
                filteredDonations.map((d) => (
                  <tr key={d.id} className="hover:bg-orange-50/20">
                    <td className="py-3.5 px-5 font-mono text-gray-600 font-semibold">
                      {d.publicRef}
                      {d.receiptNumber && (
                        <div className="text-[10px] text-gray-400 font-normal">
                          {d.receiptNumber}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-bold text-gray-900">{d.donorName}</div>
                      <div className="text-[10px] text-gray-400">{d.donorEmail}</div>
                      <div className="text-[10px] text-gray-400">{d.donorPhone}</div>
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-gray-800">
                        {d.campaign?.title || "General Foundation Fund"}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 font-extrabold text-sm text-[#EB5425]">
                      {formatCurrency(d.amount)}
                    </td>

                    <td className="py-3.5 px-5 text-gray-500">
                      <div>{d.paymentMode}</div>
                      {d.offlineApproved && (
                        <span className="text-[10px] text-emerald-600">
                          Approved by {d.offlineApprovedBy}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          d.status === "SUCCESSFUL"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : d.status === "REFUNDED"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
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
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 hover:text-red-700 hover:underline"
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
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 border border-gray-200 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-extrabold text-lg text-gray-900">
                Record Offline Donation (Maker/Checker)
              </h3>
              <button
                onClick={() => setShowOfflineModal(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordOffline} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Donor Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={offlineForm.donorName}
                  onChange={(e) =>
                    setOfflineForm({ ...offlineForm, donorName: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={offlineForm.donorEmail}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, donorEmail: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={offlineForm.donorPhone}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, donorPhone: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Amount (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    value={offlineForm.amount}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, amount: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Payment Mode
                  </label>
                  <select
                    value={offlineForm.paymentMode}
                    onChange={(e) =>
                      setOfflineForm({ ...offlineForm, paymentMode: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900"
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
                  className="w-full bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs py-3 rounded-xl transition-all shadow-sm"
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
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 border border-gray-200 shadow-2xl animate-in zoom-in-95">
            <h3 className="font-extrabold text-lg text-gray-900">
              Process Donation Refund
            </h3>
            <p className="text-xs text-gray-500">
              Ref: <span className="font-mono text-gray-900 font-bold">{selectedDonation.publicRef}</span> •{" "}
              Amount:{" "}
              <span className="font-bold text-[#EB5425]">
                {formatCurrency(selectedDonation.amount)}
              </span>
            </p>

            <form onSubmit={handleProcessRefund} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Reason for Refund (Mandatory audit trail) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  placeholder="e.g. Duplicate transaction reported by donor or erroneous amount."
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-gray-900"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRefundModal(false)}
                  className="px-4 py-2 rounded-xl text-gray-500 hover:text-gray-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Confirm & Log Refund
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
