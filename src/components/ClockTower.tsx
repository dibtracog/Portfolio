/**
 * True golden silhouette of the BITS Pilani Clock Tower (Pilani Campus),
 * modeled after the real Art Deco / Indo-Saracenic landmark:
 * - Slender finial spire and stepped cap
 * - Iconic swept curved wing canopy overhanging the scalloped bell pavilion
 * - Recessed square clock block with circular star-spoke dial cutout
 * - Tapered trapezoidal shaft with 3 stacked tiers of 3 tall vertical slits
 * - Stepped flat-roofed wings, flanking stair-towers, mini outer chhatris,
 *   and central 3-door entrance portico.
 */
export function ClockTower({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Warm backlight halo radiating behind the curved canopy and clock face */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(38% 36% at 50% 28%, rgba(245, 208, 97, 0.24) 0%, rgba(212, 161, 54, 0.08) 46%, transparent 74%)',
        }}
      />

      <svg
        viewBox="0 0 900 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax meet"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="bitsSilhouetteGold" x1="450" y1="20" x2="450" y2="758" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBE38A" stopOpacity="0.58" />
            <stop offset="22%" stopColor="#F2C94C" stopOpacity="0.44" />
            <stop offset="56%" stopColor="#C8952E" stopOpacity="0.26" />
            <stop offset="86%" stopColor="#8A641B" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#060605" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="bitsWingGold" x1="450" y1="520" x2="450" y2="758" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A136" stopOpacity="0.26" />
            <stop offset="70%" stopColor="#8A641B" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#060605" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="bitsClockAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#F5D061" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F5D061" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft clock backlight */}
        <circle cx="450" cy="224" r="56" fill="url(#bitsClockAura)" />

        {/* === 1. UNIFIED GOLDEN SILHOUETTE OF THE OUTER WINGS & MINI CHHATRIS === */}
        {/* Left outer mini-chhatri */}
        <path
          d="M110 538 L110 548 M104 548 Q110 542 116 548 M90 564 C92 552 100 548 110 548 C120 548 128 552 130 564 Z"
          fill="url(#bitsWingGold)"
          stroke="#F5D061"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />
        <rect x="86" y="564" width="48" height="4" fill="url(#bitsWingGold)" />
        <rect x="92" y="568" width="36" height="24" fill="url(#bitsWingGold)" />
        <path d="M98 592 L98 577 Q110 569 122 577 L122 592 Z" fill="#060605" fillOpacity="0.88" />

        {/* Right outer mini-chhatri */}
        <path
          d="M790 538 L790 548 M784 548 Q790 542 796 548 M770 564 C772 552 780 548 790 548 C800 548 808 552 810 564 Z"
          fill="url(#bitsWingGold)"
          stroke="#F5D061"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />
        <rect x="766" y="564" width="48" height="4" fill="url(#bitsWingGold)" />
        <rect x="772" y="568" width="36" height="24" fill="url(#bitsWingGold)" />
        <path d="M778 592 L778 577 Q790 569 802 577 L802 592 Z" fill="#060605" fillOpacity="0.88" />

        {/* Stepped flat-roofed base silhouette */}
        <path
          d="
            M 48 758
            L 48 594 L 154 594
            L 154 534 L 274 534
            L 274 494 L 336 494
            L 336 534 L 564 534
            L 564 494 L 626 494
            L 626 534 L 746 534
            L 746 594 L 852 594
            L 852 758 Z
          "
          fill="url(#bitsWingGold)"
        />

        {/* Delicate horizontal cornice ledges on base wings */}
        <line x1="44" y1="594" x2="156" y2="594" stroke="#F5D061" strokeOpacity="0.32" strokeWidth="1.5" />
        <line x1="744" y1="594" x2="856" y2="594" stroke="#F5D061" strokeOpacity="0.32" strokeWidth="1.5" />
        <line x1="150" y1="534" x2="278" y2="534" stroke="#F5D061" strokeOpacity="0.34" strokeWidth="1.5" />
        <line x1="622" y1="534" x2="750" y2="534" stroke="#F5D061" strokeOpacity="0.34" strokeWidth="1.5" />
        <line x1="152" y1="628" x2="276" y2="628" stroke="#F5D061" strokeOpacity="0.22" strokeWidth="1.2" />
        <line x1="624" y1="628" x2="748" y2="628" stroke="#F5D061" strokeOpacity="0.22" strokeWidth="1.2" />

        {/* === 2. MAIN TAPERED ART DECO TOWER SHAFT, CLOCK BLOCK, CANOPY & SPIRE === */}
        {/* Slender finial spire + weathervane pin */}
        <line x1="450" y1="16" x2="450" y2="58" stroke="#FBE38A" strokeOpacity="0.78" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M443 24 Q450 32 457 24" stroke="#FBE38A" strokeOpacity="0.7" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="450" cy="40" r="2.6" fill="#FBE38A" fillOpacity="0.75" />

        {/* Small stepped cap above the curved wing canopy */}
        <path
          d="M412 88 L420 68 L442 60 L458 60 L480 68 L488 88 Z"
          fill="url(#bitsSilhouetteGold)"
        />

        {/* Iconic swept curved wing canopy flaring outward & downward */}
        <path
          d="
            M 450 78
            C 496 78 524 110 538 156
            C 526 128 506 108 486 108
            L 486 172
            L 414 172
            L 414 108
            C 394 108 374 128 362 156
            C 376 110 404 78 450 78 Z
          "
          fill="url(#bitsSilhouetteGold)"
        />
        {/* Crisp top highlight edge tracing the iconic wing curve */}
        <path
          d="M 362 156 C 376 110 404 78 450 78 C 496 78 524 110 538 156"
          stroke="#FFF0B8"
          strokeOpacity="0.65"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />

        {/* Main recessed clock box + gently tapered trapezoidal shaft */}
        <path
          d="
            M 390 172
            L 510 172
            L 510 184
            L 522 184
            L 522 276
            L 534 276
            L 562 560
            L 338 560
            L 366 276
            L 378 276
            L 378 184
            L 390 184 Z
          "
          fill="url(#bitsSilhouetteGold)"
        />

        {/* Subtle structural ledge steps on shaft */}
        <line x1="386" y1="172" x2="514" y2="172" stroke="#FBE38A" strokeOpacity="0.58" strokeWidth="1.8" />
        <line x1="364" y1="276" x2="536" y2="276" stroke="#F5D061" strokeOpacity="0.45" strokeWidth="1.6" />

        {/* Projecting central balcony ledge below the 3 vertical slit tiers */}
        <path
          d="M412 480 L488 480 L484 494 L416 494 Z"
          fill="url(#bitsSilhouetteGold)"
          stroke="#FBE38A"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Central flat-roofed entrance portico at ground level */}
        <rect x="314" y="618" width="272" height="140" fill="url(#bitsWingGold)" />
        <line x1="308" y1="618" x2="592" y2="618" stroke="#F5D061" strokeOpacity="0.38" strokeWidth="1.8" />
        {/* Portico eave */}
        <line x1="336" y1="560" x2="564" y2="560" stroke="#F5D061" strokeOpacity="0.38" strokeWidth="1.8" />

        {/* === 3. CLEAN NEGATIVE-SPACE CUTOUTS (#060605) === */}
        {/* Scalloped arched openings inside bell pavilion */}
        <path
          d="M428 168 L428 128 Q450 108 472 128 L472 168 Z"
          fill="#060605"
          fillOpacity="0.88"
        />
        {/* Delicate center mullion inside bell pavilion */}
        <line x1="450" y1="118" x2="450" y2="168" stroke="#F2C94C" strokeOpacity="0.35" strokeWidth="2" />

        {/* Iconic circular clock face cutout with star-spoke dial */}
        <circle cx="450" cy="226" r="33" fill="#060605" fillOpacity="0.92" stroke="#FBE38A" strokeOpacity="0.72" strokeWidth="1.8" />
        <circle cx="450" cy="226" r="27" stroke="#F5D061" strokeOpacity="0.28" strokeWidth="0.9" />
        {/* Star-spoke lattice motif matching real Pilani clock dial */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={450 + Math.sin(a) * 14}
              y1={226 - Math.cos(a) * 14}
              x2={450 + Math.sin(a) * 26.5}
              y2={226 - Math.cos(a) * 26.5}
              stroke="#F5D061"
              strokeOpacity={i % 3 === 0 ? 0.68 : 0.34}
              strokeWidth={i % 3 === 0 ? 1.4 : 0.9}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="450" cy="226" r="14" stroke="#F5D061" strokeOpacity="0.24" strokeWidth="0.8" />
        {/* Clock hands */}
        <line x1="450" y1="226" x2="438" y2="217" stroke="#FFF6D6" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="450" y1="226" x2="465" y2="214" stroke="#FFF6D6" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="450" cy="226" r="2.4" fill="#FBE38A" />

        {/* 3 stacked tiers x 3 tall slender vertical window slits (signature shaft detail!) */}
        {[304, 366, 428].map((tierY) => (
          <g key={tierY}>
            <rect x="424" y={tierY} width="10" height="44" fill="#060605" fillOpacity="0.86" />
            <rect x="445" y={tierY} width="10" height="44" fill="#060605" fillOpacity="0.86" />
            <rect x="466" y={tierY} width="10" height="44" fill="#060605" fillOpacity="0.86" />
          </g>
        ))}

        {/* 4-slit transom window below the projecting balcony ledge */}
        {[424, 439, 454, 469].map((wx) => (
          <rect key={wx} x={wx} y="506" width="8" height="32" fill="#060605" fillOpacity="0.86" />
        ))}

        {/* Narrow flanking stair-tower stacked square punch-windows */}
        {[512, 529, 546, 563, 580].map((sy) => (
          <g key={sy}>
            <rect x="299" y={sy} width="10" height="10" fill="#060605" fillOpacity="0.82" />
            <rect x="591" y={sy} width="10" height="10" fill="#060605" fillOpacity="0.82" />
          </g>
        ))}

        {/* Portico top clerestory squares & 3 tall entrance doors */}
        {[364, 402, 444, 486, 524].map((px) => (
          <rect key={px} x={px} y="638" width="12" height="12" fill="#060605" fillOpacity="0.8" />
        ))}
        {[382, 434, 486].map((dx) => (
          <rect key={dx} x={dx} y="672" width="32" height="86" fill="#060605" fillOpacity="0.9" />
        ))}

        {/* Outer wing arched ground-floor openings */}
        {[66, 98, 128, 764, 794, 824].map((ax) => (
          <path
            key={ax}
            d={`M${ax - 9} 758 L${ax - 9} 702 Q${ax} 688 ${ax + 9} 702 L${ax + 9} 758 Z`}
            fill="#060605"
            fillOpacity="0.84"
          />
        ))}
        {/* Outer wing upper rectangular windows */}
        {[66, 102, 134, 764, 796, 830].map((ux) => (
          <rect key={ux} x={ux - 7} y="622" width="14" height="28" fill="#060605" fillOpacity="0.72" />
        ))}
        {/* Mid wing windows */}
        {[184, 214, 244, 656, 686, 716].map((mx) => (
          <g key={mx}>
            <rect x={mx - 8} y="566" width="16" height="32" fill="#060605" fillOpacity="0.72" />
            <rect x={mx - 8} y="666" width="16" height="44" fill="#060605" fillOpacity="0.78" />
          </g>
        ))}
      </svg>
    </div>
  );
}
