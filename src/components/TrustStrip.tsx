interface TrustStripProps {
  showComplianceBadges?: boolean;
}

export default function TrustStrip({ showComplianceBadges = false }: TrustStripProps) {
  const runnerItems = [
    "Government Registered NGO",
    "Radical Fund Transparency",
    "Audited Impact Outcomes",
    "Verified Field Execution",
    "Cryptographic Certificates",
    "Zero Guesswork NGO",
    "100% Server Reconciled Donations",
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
