import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import PublicLayout from "@/components/PublicLayout";
import { formatCurrency } from "@/lib/utils";
import {
  Heart,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  CalendarHeart,
  Utensils,
  GraduationCap,
  HeartPulse,
  Briefcase,
  ShieldAlert,
  Star,
  Quote,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export const revalidate = 60; // ISR cache revalidation every minute

const iconMap: Record<string, any> = {
  Utensils,
  GraduationCap,
  HeartPulse,
  Briefcase,
  ShieldAlert,
  HeartHandshake: Heart,
};

export default async function HomePage() {
  // 1. Fetch Impact Indicators
  const impactCounters = await prisma.impactIndicator.findMany({
    where: { isApproved: true },
    orderBy: { sortOrder: "asc" },
    take: 4,
  });

  // 2. Fetch Programmes
  const programmes = await prisma.programme.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { sortOrder: "asc" },
    take: 6,
  });

  // 3. Fetch Active Campaigns and compute verified raised amount strictly on server
  const rawCampaigns = await prisma.campaign.findMany({
    where: { status: "ACTIVE" },
    include: {
      donations: {
        where: { status: "SUCCESSFUL" },
        select: { amount: true },
      },
    },
    take: 3,
  });

  const campaigns = rawCampaigns.map((camp) => {
    const verifiedRaised = camp.donations.reduce((acc, d) => acc + d.amount, 0);
    const progress = Math.min(Math.round((verifiedRaised / camp.goalAmount) * 100), 100);
    return {
      ...camp,
      verifiedRaised,
      progress,
    };
  });

  // 4. Fetch Partners
  const partners = await prisma.partnerOrganisation.findMany({
    where: { permissionOnFile: true },
    take: 8,
  });

  // 5. Fetch Team Members
  const teamMembers = await prisma.teamMember.findMany({
    where: { isApproved: true },
    orderBy: { sortOrder: "asc" },
    take: 4,
  });

  // 6. Fetch Testimonials
  const testimonials = await prisma.testimonial.findMany({
    where: { isApproved: true },
    orderBy: { sortOrder: "asc" },
    take: 3,
  });

  return (
    <PublicLayout>
      {/* SECTION 3: Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 via-white to-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Headline & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-700 text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
                <Sparkles className="w-4 h-4 text-brand-500" />
                <span>Empowering 50,000+ Lives Across India</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.12]">
                Transforming Lives With{" "}
                <span className="text-brand-500 underline decoration-brand-200 underline-offset-8">
                  Radical
                </span>{" "}
                Transparency.
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Gropto Foundation is committed to verified social change. Every rupee donated
                is publicly tracked, every meal served is audited, and every child supported
                is accounted for. Zero guesswork, pure impact.
              </p>

              {/* Dual CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/donate"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-bold text-base px-8 py-4 rounded-full shadow-xl shadow-brand-500/25 transition-all transform hover:-translate-y-0.5"
                >
                  <Heart className="w-5 h-5 fill-white" />
                  <span>Donate to a Cause</span>
                </Link>

                <Link
                  href="/volunteer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-bold text-base px-8 py-4 rounded-full border-2 border-gray-200 hover:border-brand-300 shadow-sm transition-all"
                >
                  <Users className="w-5 h-5 text-brand-500" />
                  <span>Join as Volunteer</span>
                </Link>
              </div>

              {/* Credibility highlights */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Direct Field Execution
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Verifiable Donation Receipts
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Tamper-Proof Certificates
                </span>
              </div>
            </div>

            {/* Right Column: Hero Collage & Floating Chips */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Photo */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] sm:aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80"
                    alt="Gropto Foundation Child Nutrition Program"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs uppercase font-bold tracking-wider text-brand-300">
                      On-Ground Mission
                    </span>
                    <p className="text-sm font-semibold">
                      Nutritious hot meal distribution in urban settlements
                    </p>
                  </div>
                </div>

                {/* Floating Stat Chip 1 */}
                <div className="absolute -top-4 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Progress Calculation</div>
                    <div className="text-sm font-extrabold text-gray-900">100% Server Verified</div>
                  </div>
                </div>

                {/* Floating Stat Chip 2 */}
                <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Daily Meals Delivered</div>
                    <div className="text-sm font-extrabold text-gray-900">3,80,000+ Nutri-Meals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Impact Counters (Admin-Managed Verifiable Metrics) */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {impactCounters.map((counter, idx) => (
              <div
                key={counter.id}
                className="bg-gray-50 hover:bg-brand-50/50 rounded-2xl p-6 border border-gray-200/70 hover:border-brand-200 transition-all text-center flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-brand-500 tracking-tight">
                    {counter.actual.toLocaleString("en-IN")}{counter.unit}
                  </div>
                  <h3 className="mt-2 text-sm sm:text-base font-bold text-gray-900">
                    {counter.metric}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200/60 text-[11px] text-gray-500">
                  <span className="font-semibold text-gray-700">{counter.reportingPeriod}</span>
                  <p className="truncate text-gray-400 mt-0.5" title={counter.evidenceSource}>
                    Ref: {counter.evidenceSource}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: About Teaser */}
      <section className="py-16 sm:py-20 bg-gray-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[16/10]">
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80"
                  alt="About Gropto Foundation Volunteers"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
                Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                A Mission Founded on{" "}
                <span className="text-brand-500">Accountability</span> and Community Action.
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Gropto Foundation was established with a singular conviction: philanthropic work
                must be defensible, transparent, and direct. We partner with grassroots leaders,
                schools, healthcare workers, and corporate entities to eradicate childhood hunger,
                bring first-generation learners into smart classrooms, and provide immediate relief
                during climatic disasters.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-bold text-sm group"
                >
                  <span>Learn more about our governance & values</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Programme Cards (Focus Areas) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              Our Core Focus Areas
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900">
              Sustainable Solutions for Lasting Social Change
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Explore our structured intervention programs across nutrition, digital learning,
              preventive health, and emergency relief.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programmes.map((prog) => {
              const IconComponent = iconMap[prog.iconName] || Heart;
              return (
                <div
                  key={prog.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-gray-200/80 hover:border-brand-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-brand-600 shadow-md">
                        {prog.category}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                        {prog.title}
                      </h3>
                      <p className="mt-2 text-sm text-gray-600 line-clamp-3 leading-relaxed">
                        {prog.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link
                      href={`/programmes/${prog.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-500 hover:text-brand-600"
                    >
                      <span>Explore Programme</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/programmes"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
            >
              <span>View All Programmes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: Live Campaigns with Verified Raised Progress */}
      <section className="py-16 sm:py-24 bg-gray-50/70 border-y border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
                Urgent Causes
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900">
                Active Campaigns Seeking Your Support
              </h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-xl">
                Every rupee shown below is aggregated solely from verified bank/gateway transactions.
              </p>
            </div>
            <Link
              href="/campaigns"
              className="mt-4 md:mt-0 text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>View all active appeals</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.map((camp) => (
              <div
                key={camp.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={camp.image}
                      alt={camp.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                      Verified Campaign
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                      {camp.category}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-gray-900 hover:text-brand-600 transition-colors">
                      <Link href={`/campaigns/${camp.slug}`}>{camp.title}</Link>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed">
                      {camp.description}
                    </p>

                    {/* Progress Bar (Server-Calculated) */}
                    <div className="mt-5 space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-brand-600">
                          {formatCurrency(camp.verifiedRaised)}
                          <span className="font-normal text-gray-500"> raised</span>
                        </span>
                        <span className="text-gray-900">{camp.progress}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-500 to-brand-600 rounded-full transition-all duration-1000"
                          style={{ width: `${camp.progress}%` }}
                        ></div>
                      </div>
                      <div className="text-[11px] text-gray-500 text-right">
                        Goal: {formatCurrency(camp.goalAmount)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={`/donate?campaign=${camp.slug}`}
                    className="w-full flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm py-3 rounded-xl shadow-md shadow-brand-500/20 transition-all"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Donate to this Campaign</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: Get Involved Blocks (Volunteer & Celebrate With Us) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Banner 1: Volunteer */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700 text-white p-8 sm:p-10 shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  Join Our Volunteer Force
                </h3>
                <p className="text-sm sm:text-base text-brand-50 leading-relaxed">
                  Contribute your skills in weekend teaching, disaster relief distribution,
                  or health camp coordination. Receive verified volunteer certificates and real impact hours.
                </p>
              </div>

              <div className="pt-8">
                <Link
                  href="/volunteer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-brand-50 text-brand-600 font-bold text-sm px-6 py-3 rounded-full shadow-md transition-all"
                >
                  <span>Apply to Volunteer</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Banner 2: Celebrate with Us */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-800 text-white p-8 sm:p-10 shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <CalendarHeart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  Celebrate With Us
                </h3>
                <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">
                  Dedicate your birthday, anniversary, or milestone day by sponsoring a meal
                  drive or learning kit distribution for 100+ children in need.
                </p>
              </div>

              <div className="pt-8">
                <Link
                  href="/celebrate"
                  className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-emerald-700 font-bold text-sm px-6 py-3 rounded-full shadow-md transition-all"
                >
                  <span>Sponsor a Celebration</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Institutional Partner Logo Strip (Scrolling Marquee) */}
      <section className="py-12 bg-gray-50 border-y border-gray-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Institutional Network & CSR Collaborations (Approved)
          </span>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee flex items-center gap-12 text-gray-500 font-bold text-sm sm:text-base">
            {partners.concat(partners).map((partner, i) => (
              <div
                key={`${partner.id}-${i}`}
                className="flex items-center gap-3 px-6 py-3 bg-white rounded-2xl border border-gray-200/80 shadow-sm shrink-0"
              >
                <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                <span className="text-gray-800 font-bold tracking-tight">{partner.name}</span>
                <span className="text-[11px] text-gray-400 font-normal">({partner.sector})</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Team Showcase */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              Approved Leadership
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900">
              Driven by Integrity & Experience
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              Meet the dedicated professionals leading Gropto Foundation's governance and field operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200/80 p-5 text-center flex flex-col items-center"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-brand-500/30 mb-4 shadow-md">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-extrabold text-base text-gray-900">{member.name}</h3>
                <div className="text-xs font-semibold text-brand-600 mt-1">
                  {member.designation}
                </div>
                <p className="mt-3 text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: Testimonials Carousel / Cards */}
      <section className="py-16 sm:py-20 bg-gray-50/70 border-t border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
              Voices of Trust
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900">
              What Supporters & Partners Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-brand-200 mb-3" />
                  <p className="text-sm text-gray-700 italic leading-relaxed">
                    "{test.reviewText}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="font-bold text-sm text-gray-900">{test.reviewerName}</div>
                  <div className="text-xs text-brand-600">{test.roleOrTitle}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Source: {test.source}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: Curated Social Feed */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-brand-600">
                Ground Reality
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Moments From the Field
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700"
            >
              <span>Follow @groptofoundation on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                img: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=600&q=80",
                caption: "1,500 hot nutritious khichdi bowls served in Rohini cluster today. Warm smiles all around!",
              },
              {
                img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
                caption: "Interactive science experiments at our Shiksha Setu center. Future innovators in the making.",
              },
              {
                img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
                caption: "Free preventive eye and dental checkup camp organized in partnership with local medical interns.",
              },
              {
                img: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=600&q=80",
                caption: "Winter relief drive: Night distribution of thermal blankets to homeless families on Delhi streets.",
              },
            ].map((post, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 aspect-square"
              >
                <img
                  src={post.img}
                  alt="Gropto field update"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white">
                  <p className="text-xs leading-snug line-clamp-3">{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
