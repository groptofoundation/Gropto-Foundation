interface TrustStripProps {
  showComplianceBadges?: boolean;
}

export default function TrustStrip({ showComplianceBadges = false }: TrustStripProps) {
  const runnerItems = [
    "Irrevocable Public Charitable Trust",
    "Registered Office: Agra, Uttar Pradesh",
    "Non-Communal & Secular Organisation",
    "Annual Chartered Accountant Audit (1 Apr – 31 Mar)",
    "Healthcare, Education, Welfare & Animal Care",
    "Radical Fund Transparency",
    "Verified Field Execution",
  ];

  return (
    <div className="top-runner h-7 sm:h-8 bg-gradient-to-r from-[#c94312] via-[#EB5425] to-[#f27c22] text-white overflow-hidden select-none">
      <div className="runner-track">
        {runnerItems.concat(runnerItems).concat(runnerItems).map((text, idx) => (
          <span key={idx}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
