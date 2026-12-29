/**
 * Stylised golden silhouette inspired by the BITS Pilani Clock Tower
 * (Indo-Saracenic colonnade base, chhatris, stepped shaft, clock face,
 * arched pavilion, ribbed dome cupola, and finial spire).
 */
export function ClockTower({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative select-none ${className}`}
    >
      {/* Warm backlight halo behind the clock face and dome */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(46% 50% at 50% 34%, rgba(245, 208, 97, 0.34) 0%, rgba(201, 149, 44, 0.14) 44%, transparent 74%)',
        }}
      />

      <svg
        viewBox="0 0 640 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full"
      >
        <defs>
          <linearGradient id="towerGoldFill" x1="320" y1="24" x2="320" y2="690" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBE38A" stopOpacity="0.62" />
            <stop offset="30%" stopColor="#F2C94C" stopOpacity="0.44" />
            <stop offset="68%" stopColor="#C4922A" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#060605" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="towerEdge" x1="320" y1="20" x2="320" y2="660" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#F5D061" stopOpacity="0.56" />
            <stop offset="85%" stopColor="#D4A136" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#060605" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="clockGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#F5D061" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#F5D061" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft clock glow */}
        <circle cx="320" cy="282" r="56" fill="url(#clockGlow)" />

        {/* === FINIAL SPIRE === */}
        <line x1="320" y1="18" x2="320" y2="86" stroke="url(#towerEdge)" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="320" cy="54" r="4.5" fill="#FBE38A" fillOpacity="0.55" />
        <circle cx="320" cy="70" r="6" fill="#F5D061" fillOpacity="0.45" />
        <path d="M312 86 Q320 74 328 86 Z" fill="#F5D061" fillOpacity="0.45" />

        {/* === RIBBED DOME CUPOLA === */}
        <path
          d="M270 156 C270 116 290 92 320 84 C350 92 370 116 370 156 Z"
          fill="url(#towerGoldFill)"
          stroke="url(#towerEdge)"
          strokeWidth="1.6"
        />
        {/* Subtle vertical dome ribs */}
        <path d="M292 156 C294 122 304 98 320 85" stroke="#FBE38A" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M320 156 L320 84" stroke="#FBE38A" strokeOpacity="0.28" strokeWidth="1" />
        <path d="M348 156 C346 122 336 98 320 85" stroke="#FBE38A" strokeOpacity="0.22" strokeWidth="1" />

        {/* Lotus cornice / overhang eave (chhajja) */}
        <path
          d="M254 164 L268 154 L372 154 L386 164 L380 172 L260 172 Z"
          fill="url(#towerGoldFill)"
          stroke="url(#towerEdge)"
          strokeWidth="1.4"
        />

        {/* === OPEN ARCHED PAVILION (BELVEDERE) === */}
        <rect x="268" y="172" width="104" height="58" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.2" />
        {/* 3 pointed Rajasthani arches inside pavilion */}
        <path d="M280 230 L280 198 Q290 183 300 198 L300 230 Z" fill="#060605" fillOpacity="0.72" stroke="#F5D061" strokeOpacity="0.34" strokeWidth="1" />
        <path d="M308 230 L308 195 Q320 178 332 195 L332 230 Z" fill="#060605" fillOpacity="0.72" stroke="#F5D061" strokeOpacity="0.38" strokeWidth="1" />
        <path d="M340 230 L340 198 Q350 183 360 198 L360 230 Z" fill="#060605" fillOpacity="0.72" stroke="#F5D061" strokeOpacity="0.34" strokeWidth="1" />

        {/* Balcony cornice */}
        <rect x="254" y="230" width="132" height="10" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.2" />
        <line x1="258" y1="244" x2="382" y2="244" stroke="#F5D061" strokeOpacity="0.28" strokeWidth="1.5" />

        {/* === CLOCK SECTION === */}
        <rect x="260" y="240" width="120" height="92" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.4" />
        {/* Corner pilasters */}
        <line x1="274" y1="244" x2="274" y2="332" stroke="#F5D061" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="366" y1="244" x2="366" y2="332" stroke="#F5D061" strokeOpacity="0.22" strokeWidth="1" />

        {/* Circular clock face */}
        <circle cx="320" cy="282" r="28" fill="#0A0906" fillOpacity="0.88" stroke="#FBE38A" strokeOpacity="0.62" strokeWidth="1.6" />
        <circle cx="320" cy="282" r="23" stroke="#F5D061" strokeOpacity="0.26" strokeWidth="0.8" />
        {/* 12 tick marks */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const inner = i % 3 === 0 ? 17.5 : 20;
          const outer = 22.5;
          return (
            <line
              key={i}
              x1={320 + Math.sin(angle) * inner}
              y1={282 - Math.cos(angle) * inner}
              x2={320 + Math.sin(angle) * outer}
              y2={282 - Math.cos(angle) * outer}
              stroke="#FBE38A"
              strokeOpacity={i % 3 === 0 ? 0.85 : 0.45}
              strokeWidth={i % 3 === 0 ? 1.5 : 0.9}
              strokeLinecap="round"
            />
          );
        })}
        {/* Hands (10:10 iconic framing) */}
        <line x1="320" y1="282" x2="310" y2="275" stroke="#FFF6D6" strokeWidth="2" strokeLinecap="round" />
        <line x1="320" y1="282" x2="333" y2="272" stroke="#FFF6D6" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="320" cy="282" r="2.2" fill="#FBE38A" />

        {/* Mid cornice band */}
        <rect x="246" y="332" width="148" height="12" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.3" />

        {/* === LOWER TOWER SHAFT === */}
        <rect x="252" y="344" width="136" height="156" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.3" />
        {/* Tall arched window niches in shaft */}
        <path d="M276 462 L276 382 Q290 364 304 382 L304 462 Z" fill="#060605" fillOpacity="0.6" stroke="#F5D061" strokeOpacity="0.24" strokeWidth="1" />
        <path d="M312 454 L312 374 Q320 360 328 374 L328 454 Z" fill="#060605" fillOpacity="0.5" stroke="#F5D061" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M336 462 L336 382 Q350 364 364 382 L364 462 Z" fill="#060605" fillOpacity="0.6" stroke="#F5D061" strokeOpacity="0.24" strokeWidth="1" />

        {/* === FLANKING CHHATRIS (LEFT & RIGHT) === */}
        {/* Left Chhatri */}
        <g>
          <line x1="158" y1="422" x2="158" y2="444" stroke="#F5D061" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M138 468 C138 452 146 444 158 440 C170 444 178 452 178 468 Z" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.2" />
          <path d="M132 472 L184 472" stroke="#F5D061" strokeOpacity="0.32" strokeWidth="1.4" />
          <rect x="138" y="472" width="40" height="28" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1" />
          <path d="M148 500 L148 484 Q158 475 168 484 L168 500 Z" fill="#060605" fillOpacity="0.7" stroke="#F5D061" strokeOpacity="0.28" strokeWidth="0.9" />
        </g>

        {/* Right Chhatri */}
        <g>
          <line x1="482" y1="422" x2="482" y2="444" stroke="#F5D061" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M462 468 C462 452 470 444 482 440 C494 444 502 452 502 468 Z" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.2" />
          <path d="M456 472 L508 472" stroke="#F5D061" strokeOpacity="0.32" strokeWidth="1.4" />
          <rect x="462" y="472" width="40" height="28" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1" />
          <path d="M472 500 L472 484 Q482 475 492 484 L492 500 Z" fill="#060605" fillOpacity="0.7" stroke="#F5D061" strokeOpacity="0.28" strokeWidth="0.9" />
        </g>

        {/* === SYMMETRICAL MAIN BUILDING COLONNADE BASE === */}
        <rect x="34" y="500" width="572" height="190" fill="url(#towerGoldFill)" stroke="url(#towerEdge)" strokeWidth="1.2" />
        <line x1="22" y1="500" x2="618" y2="500" stroke="#F5D061" strokeOpacity="0.36" strokeWidth="1.8" />
        <line x1="34" y1="518" x2="606" y2="518" stroke="#F5D061" strokeOpacity="0.2" strokeWidth="1" />

        {/* Colonnade arches across base */}
        {[64, 118, 172, 226, 294, 360, 414, 468, 522, 576].map((cx) => {
          const isCenter = cx === 294 || cx === 360;
          const halfW = isCenter ? 19 : 15;
          const archTop = isCenter ? 556 : 566;
          return (
            <path
              key={cx}
              d={`M${cx - halfW} 680 L${cx - halfW} ${archTop + 18} Q${cx} ${archTop - 4} ${cx + halfW} ${archTop + 18} L${cx + halfW} 680 Z`}
              fill="#060605"
              fillOpacity="0.58"
              stroke="#F5D061"
              strokeOpacity="0.18"
              strokeWidth="0.9"
            />
          );
        })}

        {/* Central grand portal arch */}
        <path
          d="M292 688 L292 560 Q320 530 348 560 L348 688 Z"
          fill="#060605"
          fillOpacity="0.72"
          stroke="#F5D061"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />

        {/* Subtle horizon line */}
        <line x1="0" y1="688" x2="640" y2="688" stroke="#F5D061" strokeOpacity="0.16" strokeWidth="1" />
      </svg>
    </div>
  );
}
