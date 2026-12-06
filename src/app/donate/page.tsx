"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PublicLayout from "@/components/PublicLayout";
import DonationInfoCard from "@/components/DonationInfoCard";
import SocialWorkGallery from "@/components/SocialWorkGallery";
import {
  DEFAULT_DONATION_INFO,
  type DonationInfoConfig,
  type WorkMediaItem,
} from "@/lib/site-config";
import { formatCurrency } from "@/lib/utils";
import confetti from "canvas-confetti";
import {
  Heart,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  Receipt,
  Download,
  Share2,
} from "lucide-react";

function DonationForm() {
  const searchParams = useSearchParams();
  const campaignSlug = searchParams.get("campaign");

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>("");
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");

  const [formData, setFormData] = useState({
    donorName: "",
    donorEmail: "",
    donorPhone: "",
    donorPan: "",
    donorAddress: "",
    consent: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedDonation, setCompletedDonation] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [donationInfo, setDonationInfo] = useState<DonationInfoConfig>(DEFAULT_DONATION_INFO);
  const [donateMedia, setDonateMedia] = useState<WorkMediaItem[]>([]);

  useEffect(() => {
    // Load active campaigns for dropdown
    fetch("/api/admin/campaigns")
      .then((res) => res.json())
      .then((data) => {
        if (data.campaigns) {
          setCampaigns(data.campaigns);
          if (campaignSlug) {
            const found = data.campaigns.find((c: any) => c.slug === campaignSlug);
            if (found) setSelectedCampaignId(found.id);
          }
        }
      })
      .catch(() => {});

    fetch("/api/site-config", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.donationInfo) setDonationInfo(data.donationInfo);
        if (Array.isArray(data.workMedia)) {
          setDonateMedia(
            data.workMedia.filter(
              (m: WorkMediaItem) => m.isActive && m.placements?.includes("donate")
            )
          );
        }
      })
      .catch(() => {});
  }, [campaignSlug]);

  const presetAmounts = [500, 1000, 2500, 5000, 10000];

  const handleSelectPreset = (val: number) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "");
    setCustomAmount(val);
    if (val) {
      setAmount(parseInt(val, 10));
    }
  };

  const handleSubmitDonation = async () => {
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          campaignId: selectedCampaignId || null,
          donorName: formData.donorName,
          donorEmail: formData.donorEmail,
          donorPhone: formData.donorPhone,
          donorPan: formData.donorPan,
          donorAddress: formData.donorAddress,
          paymentMode: "GATEWAY",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to process donation");
      }

      setCompletedDonation(data.donation);
      setStep(4);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      <div className="bg-gray-50/70 min-h-screen py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              Direct Social Contribution
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
              Empower Lives with Every Rupee
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              100% transparent donation pipeline. Zero hidden cuts, verifiable receipts.
            </p>

            {/* Stepper Indicator */}
            {step < 4 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <div
                  className={`flex items-center gap-2 text-xs font-bold ${
                    step >= 1 ? "text-brand-600" : "text-gray-400"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center ${
                      step >= 1 ? "bg-brand-500 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    1
                  </span>
                  <span>Amount</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-200"></div>
                <div
                  className={`flex items-center gap-2 text-xs font-bold ${
                    step >= 2 ? "text-brand-600" : "text-gray-400"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center ${
                      step >= 2 ? "bg-brand-500 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    2
                  </span>
                  <span>Details</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-200"></div>
                <div
                  className={`flex items-center gap-2 text-xs font-bold ${
                    step >= 3 ? "text-brand-600" : "text-gray-400"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center ${
                      step >= 3 ? "bg-brand-500 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    3
                  </span>
                  <span>Review & Pay</span>
                </div>
              </div>
            )}
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-xl shadow-brand-500/5">
            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200">
                {errorMsg}
              </div>
            )}

            {/* STEP 1: Select Amount & Purpose */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2">
                    Choose Cause / Campaign
                  </label>
                  <select
                    value={selectedCampaignId}
                    onChange={(e) => setSelectedCampaignId(e.target.value)}
                    className="w-full rounded-2xl border-gray-300 py-3 px-4 text-sm text-gray-800 focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50"
                  >
                    <option value="">General Purpose / Most Needed Cause</option>
                    {campaigns.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-3">
                    Select Contribution Amount (INR)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {presetAmounts.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`py-3.5 px-4 rounded-2xl font-bold text-sm sm:text-base border-2 transition-all ${
                          amount === preset && !customAmount
                            ? "border-brand-500 bg-brand-50/60 text-brand-600 shadow-sm"
                            : "border-gray-200 hover:border-gray-300 text-gray-700 bg-white"
                        }`}
                      >
                        ₹{preset.toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                      Or enter custom amount:
                    </label>
                    <div className="relative rounded-2xl shadow-sm">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500 font-bold">
                        ₹
                      </div>
                      <input
                        type="text"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        placeholder="Other Amount"
                        className="block w-full rounded-2xl border-gray-300 pl-9 pr-4 py-3 text-sm focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (amount >= 100) setStep(2);
                      else setErrorMsg("Minimum contribution amount is ₹100");
                    }}
                    className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-brand-500/25 transition-all"
                  >
                    <span>Continue to Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Donor Details */}
            {step === 2 && (
              <div className="space-y-5 animate-in fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.donorName}
                      onChange={(e) =>
                        setFormData({ ...formData, donorName: e.target.value })
                      }
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full rounded-xl border-gray-300 py-2.5 px-3.5 text-sm focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.donorEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, donorEmail: e.target.value })
                      }
                      placeholder="e.g. ramesh@example.com"
                      className="w-full rounded-xl border-gray-300 py-2.5 px-3.5 text-sm focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.donorPhone}
                      onChange={(e) =>
                        setFormData({ ...formData, donorPhone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border-gray-300 py-2.5 px-3.5 text-sm focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      PAN Card (Optional for Tax Receipt)
                    </label>
                    <input
                      type="text"
                      value={formData.donorPan}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          donorPan: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="ABCDE1234F"
                      className="w-full rounded-xl border-gray-300 py-2.5 px-3.5 text-sm focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50 uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Address (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.donorAddress}
                    onChange={(e) =>
                      setFormData({ ...formData, donorAddress: e.target.value })
                    }
                    placeholder="City, State, Pincode"
                    className="w-full rounded-xl border-gray-300 py-2.5 px-3.5 text-sm focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 text-xs text-gray-600">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="rounded text-brand-500 focus:ring-brand-500"
                    />
                    <span>
                      I declare that I am an Indian citizen donating from verified bank funds.
                    </span>
                  </label>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-semibold text-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (formData.donorName && formData.donorEmail && formData.donorPhone) {
                        setStep(3);
                      } else {
                        setErrorMsg("Please fill in Name, Email and Phone.");
                      }
                    }}
                    className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-brand-500/25 transition-all"
                  >
                    <span>Proceed to Review</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review & Simulated Secure Gateway Checkout */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in">
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200/80 space-y-3">
                  <h3 className="font-bold text-sm text-gray-900 border-b border-gray-200 pb-2">
                    Donation Summary
                  </h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Contribution Amount:</span>
                    <span className="font-extrabold text-brand-600 text-base">
                      {formatCurrency(amount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Beneficiary Purpose:</span>
                    <span className="font-semibold text-gray-800">
                      {campaigns.find((c) => c.id === selectedCampaignId)?.title ||
                        "General Purpose Foundation Fund"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Donor Name:</span>
                    <span className="font-medium text-gray-800">{formData.donorName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Receipt Email:</span>
                    <span className="font-medium text-gray-800">{formData.donorEmail}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50 text-amber-900 text-xs border border-amber-200 flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Encrypted Server-Side Checkout:</span> In
                    accordance with PRD Section 9, payments are verified server-to-server.
                    You will receive an instant digital receipt with a verifiable public ID.
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-semibold text-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleSubmitDonation}
                    className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-extrabold text-base px-8 py-4 rounded-full shadow-xl shadow-brand-500/30 transition-all"
                  >
                    <Heart className="w-5 h-5 fill-white" />
                    <span>
                      {isSubmitting ? "Processing..." : `Pay ${formatCurrency(amount)}`}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Success & Verified Receipt */}
            {step === 4 && completedDonation && (
              <div className="text-center space-y-6 animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                    Thank You, {completedDonation.donorName}!
                  </h2>
                  <p className="mt-2 text-sm text-gray-600 max-w-md mx-auto">
                    Your contribution of{" "}
                    <span className="font-bold text-brand-600">
                      {formatCurrency(completedDonation.amount)}
                    </span>{" "}
                    has been successfully verified and credited.
                  </p>
                </div>

                {/* Digital Receipt Card */}
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 text-left space-y-3 max-w-md mx-auto">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Official E-Receipt
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>

                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Public Reference:</span>
                    <span className="font-mono font-bold text-gray-900">
                      {completedDonation.publicRef}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Receipt Number:</span>
                    <span className="font-mono font-bold text-gray-900">
                      {completedDonation.receiptNumber}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Allocated To:</span>
                    <span className="font-semibold text-gray-900">
                      {completedDonation.campaignTitle}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Date & Time:</span>
                    <span className="text-gray-900">
                      {new Date(completedDonation.createdAt).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                  <button
                    onClick={() => window.print()}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs px-6 py-3 rounded-xl transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Print Receipt</span>
                  </button>
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: "Donation to Gropto Foundation",
                          text: `I just supported Gropto Foundation with ${formatCurrency(
                            completedDonation.amount
                          )}. Verified reference: ${completedDonation.publicRef}`,
                          url: window.location.origin,
                        });
                      }
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-bold text-xs px-6 py-3 rounded-xl border border-gray-200 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share Cause</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {donationInfo.placements.showOnDonatePage && (
            <div className="mt-8">
              <DonationInfoCard info={donationInfo} />
            </div>
          )}
        </div>

        {donateMedia.length > 0 && (
          <div className="mt-12">
            <SocialWorkGallery
              items={donateMedia}
              eyebrow="Where Your Support Goes"
              heading="See Our Field Work in Action"
            />
          </div>
        )}
      </div>
    </PublicLayout>
  );
}

export default function DonatePage() {
  return (
    <Suspense
      fallback={
        <PublicLayout>
          <div className="min-h-screen py-24 text-center text-gray-500 font-bold">
            Loading donation checkout...
          </div>
        </PublicLayout>
      }
    >
      <DonationForm />
    </Suspense>
  );
}
