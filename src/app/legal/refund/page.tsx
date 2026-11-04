import PublicLayout from "@/components/PublicLayout";

export default function RefundPolicyPage() {
  return (
    <PublicLayout>
      <div className="bg-gray-50/70 min-h-screen py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-6">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              Statutory Disclosure
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Donation & Refund Policy
            </h1>
            <p className="text-xs text-gray-500">Effective Date: 4 November 2026</p>

            <div className="prose prose-sm text-gray-700 space-y-4 leading-relaxed">
              <p>
                Gropto Foundation is dedicated to responsible and transparent financial administration.
                We recognize that technical errors or accidental duplicate donations can occasionally occur.
              </p>

              <h3 className="text-lg font-bold text-gray-900 pt-2">1. Refund Eligibility</h3>
              <p>
                Refund requests are entertained under the following circumstances:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                <li>Technical glitch resulting in a duplicate debit for a single intended donation.</li>
                <li>Incorrect donation amount entered erroneously by the supporter.</li>
                <li>Unauthorized transaction reported within 7 business days of debit.</li>
              </ul>

              <h3 className="text-lg font-bold text-gray-900 pt-2">2. Processing Time & Maker/Checker Verification</h3>
              <p>
                In accordance with PRD Section 9, all refund requests undergo formal maker/checker review
                by our Fundraising & Finance Manager. Approved refunds are initiated through the originating
                payment gateway back to the source bank account within 7 to 10 working days.
              </p>

              <h3 className="text-lg font-bold text-gray-900 pt-2">3. How to Request a Refund</h3>
              <p>
                Please email <code>finance@groptofoundation.org</code> with your transaction reference number
                (e.g., GRP-DON-XXXX), date, amount, and reason for the refund request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

