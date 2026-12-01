/** Decorative illustration: no invented usage counts or live statistics. */
export function NetworkIllustration() {
  return <svg className="network-illustration" viewBox="0 0 420 320" fill="none" aria-hidden="true">
    <defs><linearGradient id="network-metal" x1="60" y1="15" x2="360" y2="310" gradientUnits="userSpaceOnUse"><stop stopColor="#eed0a5" /><stop offset="1" stopColor="#a47548" /></linearGradient></defs>
    <circle className="intro-orbit" cx="210" cy="160" r="118" stroke="#e4b67b" strokeOpacity=".16" strokeDasharray="3 9" />
    <circle className="intro-orbit intro-orbit-inner" cx="210" cy="160" r="78" stroke="#e4b67b" strokeOpacity=".12" />
    <path className="intro-connections" d="M210 160 105 68M210 160 315 68M210 160 210 264" stroke="#d4ab78" strokeOpacity=".65" strokeWidth="1.5" strokeDasharray="5 6" />
    <g className="intro-hub"><rect x="148" y="113" width="124" height="94" rx="20" fill="url(#network-metal)" /><path d="M185 153 210 138 235 153v19l-25 15-25-15z M185 153l25 15 25-15M210 168v19" stroke="#372b20" strokeWidth="2" strokeLinejoin="round" /><text x="210" y="199" textAnchor="middle" fill="#372b20" fontSize="9" fontWeight="600" letterSpacing="2">HUBIN</text></g>
    <g className="intro-nodes" fill="#312d28" stroke="#887356"><rect x="42" y="28" width="126" height="80" rx="13" /><rect x="252" y="28" width="126" height="80" rx="13" /><rect x="147" y="224" width="126" height="80" rx="13" /></g>
    <g className="intro-node-icons" stroke="#e8bd86" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d="m86 54 19-9 19 9-19 9-19-9zm8 4v10q11 9 22 0V58" /><path d="M305 70V45h20v25m-28 0h36m-21-18h6m-6 7h6" /><path d="M194 253h32v20h-32z m9 0v-5h14v5m-23 8h32" /></g>
    <g className="intro-node-labels" fill="#f5f2ed" textAnchor="middle" fontSize="12"><text x="105" y="91">Alumni</text><text x="315" y="91">Sekolah</text><text x="210" y="292">Industri</text></g>
  </svg>;
}
