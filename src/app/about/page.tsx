import Link from "next/link";
import PublicLayout from "@/components/PublicLayout";
import {
  ShieldCheck,
  Eye,
  Target,
  Heart,
  CheckCircle2,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <PublicLayout>
      <div className="bg-gray-50/70 min-h-screen py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              Our Identity & Purpose
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mt-2">
              Transforming Lives Through Accountability
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Gropto Foundation is an Indian non-profit organization dedicated to closing
              the inequality gap through verifiable nutrition, digital education, and primary healthcare.
            </p>
          </div>

          {/* Story & Genesis */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase font-bold text-brand-600">The Genesis</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Why We Started Gropto Foundation
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Too often in the non-profit sector, public faith is eroded by vague claims and lack
                of clear fund tracking. Gropto Foundation was conceived with a revolutionary promise:
                <strong> zero opacity</strong>.
              </p>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Whether distributing 10,000 thermal winter kits or serving hot nutritious khichdi
                meals in urban settlements, our operations are tied to verifiable distribution logs,
                independent volunteer spot-audits, and live digital reconciliation.
              </p>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80"
                alt="Gropto Foundation community action"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-brand-500 to-brand-700 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold">Our Vision</h3>
              <p className="text-sm sm:text-base text-brand-50 leading-relaxed">
                An India where every child in informal settlements enjoys nutritious daily meals,
                unrestricted access to modern digital education, and immediate medical care during vulnerabilities.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold">Our Mission</h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                To run scalable, tech-backed community interventions in partnership with corporate
                CSR and passionate citizens, delivering verifiable impact with complete transparency of funds.
              </p>
            </div>
          </div>

          {/* Core Governance Principles */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl font-extrabold text-gray-900">
                Our 4 Governance Commitments
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                The non-negotiable principles that guide every trustee, coordinator, and volunteer.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Defensible Metrics",
                  desc: "Every public number on our site is linked to an audited register, date range, and verifiable source.",
                },
                {
                  title: "Tamper-Proof Giving",
                  desc: "Campaign progress is calculated solely from bank-cleared donations minus approved refunds.",
                },
                {
                  title: "Ethical Dignity",
                  desc: "We strictly respect beneficiary consent and never publish photographs of minors without verified permission.",
                },
                {
                  title: "Zero Waste Supply",
                  desc: "Direct field procurement ensures over 90% of budget reaches on-ground community provisions.",
                },
              ].map((p, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-600 font-bold flex items-center justify-center text-xs">
                    0{idx + 1}
                  </div>
                  <h4 className="font-bold text-sm text-gray-900">{p.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

