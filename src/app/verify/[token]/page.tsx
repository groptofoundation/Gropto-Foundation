import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PublicLayout from "@/components/PublicLayout";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Award,
  Calendar,
  Clock,
  User,
  ArrowLeft,
} from "lucide-react";

export default async function CertificateDetailPage({
  params,
}: {
  params: { token: string };
}) {
  const certificate = await prisma.certificate.findUnique({
    where: { token: params.token },
  });

  if (!certificate) {
    notFound();
  }

  return (
    <PublicLayout>
      <div className="bg-gray-50/70 min-h-screen py-12 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href="/verify"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-brand-600"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Verification Search</span>
            </Link>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border-2 border-brand-100 shadow-2xl animate-in zoom-in-95">
            {/* Header Status Strip */}
            <div
              className={`py-4 px-6 sm:px-8 flex items-center justify-between text-white ${
                certificate.status === "ISSUED" ? "bg-emerald-600" : "bg-red-600"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {certificate.status === "ISSUED" ? (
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
              <div className="font-mono text-xs opacity-90">Token: {certificate.token}</div>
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
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
                  {certificate.recipientName}
                </h1>
                <p className="text-sm font-semibold text-gray-600 mt-1">
                  {certificate.roleTitle} — {certificate.programmeName}
                </p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-brand-500" />
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Verified Hours</div>
                    <div className="font-extrabold text-gray-900">
                      {certificate.hoursServed} Hours
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-brand-500" />
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Issue Date</div>
                    <div className="font-bold text-gray-900">
                      {formatDate(certificate.issueDate)}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center gap-3">
                  <User className="w-5 h-5 text-brand-500" />
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Authorized Signatory</div>
                    <div className="font-bold text-gray-900 text-xs">
                      {certificate.issuedByName}
                    </div>
                  </div>
                </div>
              </div>

              {certificate.status === "REVOKED" && (
                <div className="p-4 rounded-2xl bg-red-50 text-red-700 text-xs border border-red-200">
                  <span className="font-bold">Revocation Notice:</span> This credential was
                  revoked by Gropto Foundation administration. Reason:{" "}
                  {certificate.revokeReason || "Administrative review"}.
                </div>
              )}

              <div className="pt-2 text-center text-xs text-gray-400">
                Verified through Gropto Foundation Cryptographic Registry.
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

