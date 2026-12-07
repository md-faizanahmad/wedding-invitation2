export default function WeddingStage() {
  const flowers = [
    { x: 28, y: 555, scale: 1.1 },
    { x: 72, y: 590, scale: 0.8 },
    { x: 112, y: 555, scale: 0.9 },
    { x: 278, y: 555, scale: 0.9 },
    { x: 318, y: 590, scale: 0.8 },
    { x: 362, y: 555, scale: 1.1 },
    { x: 48, y: 635, scale: 0.9 },
    { x: 342, y: 635, scale: 0.9 },
  ];

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#eadcc4]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 390 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="stage-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7e9" />
            <stop offset="60%" stopColor="#f2e5d0" />
            <stop offset="100%" stopColor="#ddc9aa" />
          </linearGradient>

          <linearGradient id="stage-marble" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a88c69" />
            <stop offset="25%" stopColor="#f8ead4" />
            <stop offset="50%" stopColor="#d9c19e" />
            <stop offset="75%" stopColor="#fff3dc" />
            <stop offset="100%" stopColor="#a88c69" />
          </linearGradient>

          <linearGradient id="stage-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eee0c6" />
            <stop offset="100%" stopColor="#bca27d" />
          </linearGradient>

          <linearGradient id="fountain-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d6e9dd" />
            <stop offset="45%" stopColor="#8eb8aa" />
            <stop offset="100%" stopColor="#537f78" />
          </linearGradient>

          <linearGradient id="fountain-stone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff5e2" />
            <stop offset="55%" stopColor="#d6c3a3" />
            <stop offset="100%" stopColor="#a88c69" />
          </linearGradient>

          <radialGradient id="stage-light">
            <stop offset="0%" stopColor="#fffdf5" stopOpacity=".95" />
            <stop offset="100%" stopColor="#fff5df" stopOpacity="0" />
          </radialGradient>

          <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          <filter
            id="flower-shadow"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Background */}
        <rect width="390" height="700" fill="url(#stage-wall)" />
        <ellipse cx="195" cy="245" rx="175" ry="260" fill="url(#stage-light)" />

        {/* Architectural wall */}
        <path
          d="M40 0 H350 V558 H40Z"
          fill="#f8efdf"
          stroke="#c7ad88"
          strokeWidth="3"
        />

        <path
          d="M51 0 H339 V548 H51Z"
          fill="none"
          stroke="#ddc9a8"
          strokeWidth="1.5"
        />

        {/* Decorative wall moulding */}
        <path
          d="M67 0 V510 M323 0 V510"
          stroke="#c9b18d"
          strokeWidth="2"
          opacity=".7"
        />

        <path
          d="M72 0 V510 M318 0 V510"
          stroke="#fff9ed"
          strokeWidth="2"
          opacity=".8"
        />

        <path
          d="M48 510 Q195 490 342 510"
          fill="none"
          stroke="#b99c75"
          strokeWidth="3"
        />

        {/* Decorative pillars */}
        {[64, 326].map((x) => (
          <g key={x}>
            <rect
              x={x - 12}
              y="180"
              width="24"
              height="332"
              rx="3"
              fill="url(#stage-marble)"
              stroke="#b69a75"
              strokeWidth="1"
            />

            <rect
              x={x - 20}
              y="175"
              width="40"
              height="12"
              rx="2"
              fill="#c0a27c"
            />

            <rect
              x={x - 19}
              y="505"
              width="38"
              height="13"
              rx="2"
              fill="#b69a75"
            />

            <path
              d={`M${x - 5} 190 V500`}
              stroke="#fff9ed"
              strokeWidth="2"
              opacity=".8"
            />

            <path
              d={`M${x + 7} 190 V500`}
              stroke="#9e815e"
              strokeWidth="1"
              opacity=".35"
            />
          </g>
        ))}

        {/* Floor */}
        <path d="M0 540 Q195 510 390 540 V700 H0Z" fill="url(#stage-floor)" />

        <path
          d="M0 558 Q195 528 390 558"
          stroke="#fff3dc"
          strokeWidth="3"
          fill="none"
          opacity=".8"
        />

        {/* Floor reflections */}
        <ellipse
          cx="195"
          cy="625"
          rx="135"
          ry="45"
          fill="#fff6e4"
          opacity=".18"
          filter="url(#soft-shadow)"
        />

        {/* Garden foliage */}
        <g fill="#596f4c">
          <path d="M0 575 Q15 495 47 535 Q55 475 87 525 Q104 480 125 555 L130 670 H0Z" />
          <path d="M390 575 Q375 495 343 535 Q335 475 303 525 Q286 480 265 555 L260 670 H390Z" />
        </g>

        <g fill="#82936a">
          <path d="M0 625 Q28 540 55 575 Q78 520 106 585 L100 680 H0Z" />
          <path d="M390 625 Q362 540 335 575 Q312 520 284 585 L290 680 H390Z" />
        </g>

        {/* Individual flower arrangements */}
        {flowers.map(({ x, y, scale }, index) => (
          <g key={index} transform={`translate(${x} ${y}) scale(${scale})`}>
            <ellipse
              cx="0"
              cy="15"
              rx="18"
              ry="7"
              fill="#4e5c3c"
              opacity=".3"
              filter="url(#flower-shadow)"
            />

            <path
              d="M0 10 Q-14 -12 -8 -35 M0 10 Q14 -15 10 -33 M0 8 Q-22 -3 -24 -20"
              fill="none"
              stroke="#4d6946"
              strokeWidth="2.5"
            />

            <path d="M-8 -20 Q-26 -31 -27 -16 Q-17 -7 -8 -20Z" fill="#778c60" />

            <path d="M8 -19 Q25 -31 25 -16 Q17 -7 8 -19Z" fill="#788c60" />

            {/* Pink flower */}
            <g className="stage-flower">
              <ellipse cx="0" cy="-39" rx="6" ry="12" fill="#dba99f" />
              <ellipse
                cx="0"
                cy="-39"
                rx="6"
                ry="12"
                fill="#edc9b9"
                transform="rotate(60 0 -39)"
              />
              <ellipse
                cx="0"
                cy="-39"
                rx="6"
                ry="12"
                fill="#dba99f"
                transform="rotate(120 0 -39)"
              />
              <ellipse
                cx="0"
                cy="-39"
                rx="6"
                ry="12"
                fill="#f4dfcf"
                transform="rotate(180 0 -39)"
              />
              <circle cx="0" cy="-39" r="4" fill="#b68d55" />
            </g>
          </g>
        ))}

        {/* Flower pots */}
        {[115, 275].map((x) => (
          <g key={x}>
            <ellipse
              cx={x}
              cy="577"
              rx="23"
              ry="6"
              fill="#8e7356"
              opacity=".3"
            />
            <path
              d={`M${x - 17} 548 H${x + 17} L${x + 12} 578 H${x - 12}Z`}
              fill="url(#fountain-stone)"
              stroke="#b49a77"
              strokeWidth="1.5"
            />
            <path
              d={`M${x - 20} 548 H${x + 20}`}
              stroke="#a98b65"
              strokeWidth="4"
            />
          </g>
        ))}

        {/* Fountain shadow */}
        <ellipse
          cx="195"
          cy="631"
          rx="105"
          ry="17"
          fill="#705b43"
          opacity=".25"
          filter="url(#soft-shadow)"
        />

        {/* Fountain lower pedestal */}
        <path
          d="M165 545 H225 L218 577 H172Z"
          fill="url(#fountain-stone)"
          stroke="#a78c68"
          strokeWidth="2"
        />

        <path d="M157 545 H233 L228 552 H162Z" fill="#b89a73" />

        {/* Fountain basin base */}
        <ellipse cx="195" cy="616" rx="102" ry="20" fill="#ad9270" />

        <path
          d="M94 586 Q195 564 296 586 L278 618 Q195 641 112 618Z"
          fill="url(#fountain-stone)"
          stroke="#a88c69"
          strokeWidth="3"
        />

        <path
          d="M108 587 Q195 568 282 587"
          fill="none"
          stroke="#fff8e8"
          strokeWidth="4"
        />

        {/* Water surface */}
        <ellipse
          cx="195"
          cy="586"
          rx="84"
          ry="14"
          fill="url(#fountain-water)"
        />

        <ellipse
          cx="195"
          cy="586"
          rx="69"
          ry="8"
          fill="none"
          stroke="#e7f2e9"
          strokeWidth="1.5"
          opacity=".9"
        />

        {/* Animated water ripples */}
        <g className="fountain-ripple">
          <ellipse
            cx="195"
            cy="582"
            rx="22"
            ry="4"
            fill="none"
            stroke="#f5fff1"
            strokeWidth="1.5"
          />
        </g>

        <g className="fountain-ripple fountain-ripple-delay">
          <ellipse
            cx="195"
            cy="582"
            rx="38"
            ry="6"
            fill="none"
            stroke="#e6f3e9"
            strokeWidth="1"
          />
        </g>

        {/* Central fountain ornament */}
        <path
          d="M195 570 Q174 546 185 523 Q195 535 195 550 Q195 535 205 523 Q216 546 195 570Z"
          fill="url(#fountain-water)"
          stroke="#91b6a9"
          strokeWidth="1.5"
        />

        <path
          d="M195 565 Q190 544 195 532 Q200 544 195 565Z"
          fill="#eff8e9"
          opacity=".85"
        />

        <circle cx="195" cy="519" r="5" fill="#d8bd91" />

        {/* Animated water streams */}
        <g className="fountain-waterfall">
          <path
            d="M190 526 Q170 547 172 571"
            stroke="#e9f7ed"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M200 526 Q220 547 218 571"
            stroke="#e9f7ed"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Water droplets */}
        <g className="fountain-droplets" fill="#dff5ed">
          <circle cx="180" cy="540" r="2" />
          <circle cx="211" cy="544" r="2.5" />
          <circle cx="190" cy="550" r="1.5" />
        </g>

        {/* Fountain decorative trim */}
        <path
          d="M115 607 Q195 629 275 607"
          fill="none"
          stroke="#fff4df"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
