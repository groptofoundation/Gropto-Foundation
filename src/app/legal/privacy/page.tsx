import PublicLayout from "@/components/PublicLayout";

export default function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      <div className="bg-gray-50/70 min-h-screen py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-6">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              Statutory Disclosure
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Privacy Policy
            </h1>
            <p className="text-xs text-gray-500">Last updated: 4 November 2026</p>

            <div className="prose prose-sm text-gray-700 space-y-4 leading-relaxed">
              <p>
                Gropto Foundation is committed to protecting your privacy in full compliance with
                applicable Indian data protection regulations (including the Digital Personal Data
                Protection Act). This policy explains how we collect, store, and process donor,
                volunteer, and partner information.
              </p>

              <h3 className="text-lg font-bold text-gray-900 pt-2">1. Data We Collect</h3>
              <p>
                We only collect data strictly necessary to fulfill donation acknowledgements, volunteer
                coordination, or CSR partnership communications. This includes name, email, phone number,
                and address. PAN details are collected solely where required for tax certification receipts.
              </p>

              <h3 className="text-lg font-bold text-gray-900 pt-2">2. Payment & Card Security</h3>
              <p>
                In strict adherence to PRD Section 19, Gropto Foundation never stores payment card numbers,
                CVVs, or UPI PINs on its servers. All payment transactions are executed through PCI-DSS certified
                gateway providers via server-to-server encrypted protocols.
              </p>

              <h3 className="text-lg font-bold text-gray-900 pt-2">3. Beneficiary Data Privacy</h3>
              <p>
                We uphold strict dignity standards for all community beneficiaries. Photographs or testimonials
                of minors are never collected or displayed without verified, recorded parental/guardian consent.
              </p>

              <h3 className="text-lg font-bold text-gray-900 pt-2">4. Contact for Grievances</h3>
              <p>
                For any data access, rectification, or deletion requests, please contact our Data Protection
                Officer at: <code>grievance@groptofoundation.org</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

