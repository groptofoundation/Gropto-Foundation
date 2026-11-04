"use client";

import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import { formatDate } from "@/lib/utils";
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Award,
  Calendar,
  Clock,
  User,
  ArrowRight,
} from "lucide-react";

export default function VerifyPage() {
  const [tokenInput, setTokenInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [cert, setCert] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleVerify = async (tokenToTest?: string) => {
    const queryToken = (tokenToTest || tokenInput).trim();
    if (!queryToken) {
      setErrorMsg("Please enter a valid certificate token.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setCert(null);

    try {
      const res = await fetch(`/api/certificates/verify/${encodeURIComponent(queryToken)}`);
      const data = await res.json();

      if (!res.ok || !data.found) {
        setErrorMsg(data.error || "No certificate found for this token.");
      } else {
        setCert(data.certificate);
      }
    } catch {
      setErrorMsg("Error verifying certificate. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="bg-gray-50/70 min-h-screen py-12 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-700 text-xs font-bold tracking-wide mb-3">
              <Award className="w-4 h-4 text-brand-500" />
              <span>Public Credential Verification Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Verify Volunteer Certificate
            </h1>
            <p className="mt-2 text-sm text-gray-600 max-w-xl mx-auto">
              Every Gropto Foundation certificate is generated with a non-guessable cryptographic
              token. Enter the certificate token below to verify authenticity and active status.
            </p>
          </div>

          {/* Search Box */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl shadow-brand-500/5 mb-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleVerify();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="e.g. GRP-CRT-8842-9901"
                  className="w-full rounded-2xl border-gray-300 pl-11 pr-4 py-3.5 text-sm font-mono text-gray-900 focus:border-brand-500 focus:ring-brand-500 bg-gray-50/50 uppercase"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loading ? "Verifying..." : "Verify"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Pill */}
            <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
              <span>Try sample token:</span>
              <button
                type="button"
                onClick={() => {
                  setTokenInput("GRP-CRT-8842-9901");
                  handleVerify("GRP-CRT-8842-9901");
                }}
                className="font-mono font-bold text-brand-600 hover:underline bg-brand-50 px-2 py-1 rounded-md"
              >
                GRP-CRT-8842-9901
              </button>
            </div>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="bg-red-50 rounded-2xl p-6 border border-red-200 text-red-700 flex items-start gap-3 animate-in fade-in">
              <XCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm">Certificate Verification Failed</h3>
                <p className="text-xs text-red-600 mt-1">{errorMsg}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Please check the spelling of your token. Tokens follow the format{" "}
                  <code className="font-mono font-semibold">GRP-CRT-XXXX-XXXX</code>.
                </p>
              </div>
            </div>
          )}

          {/* Certificate Result Card */}
          {cert && (
            <div className="bg-white rounded-3xl overflow-hidden border-2 border-brand-100 shadow-2xl animate-in zoom-in-95">
              {/* Header Status Strip */}
              <div
                className={`py-4 px-6 sm:px-8 flex items-center justify-between text-white ${
                  cert.status === "ISSUED" ? "bg-emerald-600" : "bg-red-600"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {cert.status === "ISSUED" ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Official & Valid Certificate</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-5 h-5" />
                      <span>REVOKED CERTIFICATE</span>
                    </>
                  )}
                </div>
                <div className="font-mono text-xs opacity-90">Token: {cert.token}</div>
              </div>

              {/* Certificate Body */}
              <div className="p-6 sm:p-10 space-y-6">
                <div className="text-center pb-6 border-b border-gray-100">
                  <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-500 mx-auto flex items-center justify-center mb-3">
                    <Award className="w-9 h-9" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
                    Certificate of Appreciation & Service
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
                    {cert.recipientName}
                  </h2>
                  <p className="text-sm font-semibold text-gray-600 mt-1">
                    {cert.roleTitle} — {cert.programmeName}
                  </p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center gap-3">
                    <Clock className="w-5 h-5 text-brand-500" />
                    <div>
                      <div className="text-xs text-gray-500 font-medium">Verified Hours</div>
                      <div className="font-extrabold text-gray-900">
                        {cert.hoursServed} Hours
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-brand-500" />
                    <div>
                      <div className="text-xs text-gray-500 font-medium">Issue Date</div>
                      <div className="font-bold text-gray-900">
                        {formatDate(cert.issueDate)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center gap-3">
                    <User className="w-5 h-5 text-brand-500" />
                    <div>
                      <div className="text-xs text-gray-500 font-medium">Authorized Signatory</div>
                      <div className="font-bold text-gray-900 text-xs">
                        {cert.issuedByName}
                      </div>
                    </div>
                  </div>
                </div>

                {cert.status === "REVOKED" && (
                  <div className="p-4 rounded-2xl bg-red-50 text-red-700 text-xs border border-red-200">
                    <span className="font-bold">Revocation Notice:</span> This credential was
                    revoked by Gropto Foundation administration. Reason:{" "}
                    {cert.revokeReason || "Administrative review"}.
                  </div>
                )}

                <div className="pt-2 text-center text-xs text-gray-400">
                  Securely recorded in the Gropto Foundation Public Registry (PRD Section 10).
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}

