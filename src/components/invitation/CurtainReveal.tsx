"use client";

import { useEffect, useState } from "react";

type CurtainPanelProps = {
  side: "left" | "right";
  isOpen: boolean;
};

function CurtainPanel({ side, isOpen }: CurtainPanelProps) {
  const isRight = side === "right";

  return (
    <div
      className={`absolute inset-y-0 w-[56%] transition-transform duration-2800 ease-[cubic-bezier(0.65,0,0.35,1)] ${
        isRight ? "right-0" : "left-0"
      } ${isOpen ? "scale-x-[0.08]" : "scale-x-100"}`}
      style={{
        transformOrigin: isRight ? "right center" : "left center",
        filter: "drop-shadow(0 0 14px rgba(105, 76, 42, 0.24))",
      }}
    >
      <svg
        viewBox="0 0 220 700"
        preserveAspectRatio="none"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`silk-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b99770" />
            <stop offset="10%" stopColor="#f9ebd5" />
            <stop offset="23%" stopColor="#d0b18a" />
            <stop offset="37%" stopColor="#fff3df" />
            <stop offset="52%" stopColor="#c5a27a" />
            <stop offset="67%" stopColor="#f9ead2" />
            <stop offset="82%" stopColor="#c1a17a" />
            <stop offset="100%" stopColor="#f1dfc2" />
          </linearGradient>

          <linearGradient
            id={`silk-shadow-${side}`}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#725337" stopOpacity=".26" />
            <stop offset="45%" stopColor="#fffaf0" stopOpacity=".06" />
            <stop offset="100%" stopColor="#725337" stopOpacity=".28" />
          </linearGradient>

          <linearGradient id={`gold-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8d6939" />
            <stop offset="30%" stopColor="#e6c78f" />
            <stop offset="55%" stopColor="#fff0c8" />
            <stop offset="78%" stopColor="#c39a5e" />
            <stop offset="100%" stopColor="#8d6939" />
          </linearGradient>
        </defs>

        <g transform={isRight ? "translate(220 0) scale(-1 1)" : undefined}>
          {/* Champagne silk */}
          <path
            d="M0 0 H220 V700 H0 Q24 550 9 390 Q26 190 0 0Z"
            fill={`url(#silk-${side})`}
          />

          {/* Fabric folds */}
          <path
            d="M8 0 Q48 170 25 350 Q46 540 12 700"
            fill="none"
            stroke="#94704b"
            strokeOpacity=".32"
            strokeWidth="19"
          />

          <path
            d="M45 0 Q74 180 55 350 Q80 540 43 700"
            fill="none"
            stroke="#fff8e9"
            strokeOpacity=".68"
            strokeWidth="17"
          />

          <path
            d="M83 0 Q112 180 91 360 Q115 530 83 700"
            fill="none"
            stroke="#96744f"
            strokeOpacity=".28"
            strokeWidth="21"
          />

          <path
            d="M125 0 Q151 180 133 360 Q157 530 125 700"
            fill="none"
            stroke="#fff9ed"
            strokeOpacity=".65"
            strokeWidth="18"
          />

          <path
            d="M167 0 Q192 190 173 370 Q195 550 165 700"
            fill="none"
            stroke="#8e6b46"
            strokeOpacity=".3"
            strokeWidth="20"
          />

          <path d="M0 0 H220 V700 H0Z" fill={`url(#silk-shadow-${side})`} />

          {/* Decorative inner gold border */}
          <path
            d="M207 0 Q193 180 205 350 Q190 530 207 700"
            fill="none"
            stroke={`url(#gold-${side})`}
            strokeWidth="5"
          />

          <path
            d="M201 0 Q187 180 199 350 Q184 530 201 700"
            fill="none"
            stroke="#fff1d2"
            strokeWidth="1.5"
          />

          {/* Pearl trim */}
          {Array.from({ length: 44 }, (_, index) => (
            <circle
              key={index}
              cx={204 - (index % 2) * 1.5}
              cy={index * 16}
              r="3"
              fill="#fff7e8"
              stroke="#c6a46e"
              strokeWidth=".8"
            />
          ))}

          {/* Gold tieback */}
          <path
            d="M155 310 Q185 320 204 345"
            fill="none"
            stroke="#d5b477"
            strokeWidth="5"
          />

          <path
            d="M155 310 Q185 320 204 345"
            fill="none"
            stroke="#fff0cf"
            strokeWidth="1.5"
          />

          <circle
            cx="163"
            cy="318"
            r="9"
            fill="#e9cf9c"
            stroke="#a77f45"
            strokeWidth="1.5"
          />

          {/* Tassel */}
          <path
            d="M163 327 Q176 350 165 375"
            fill="none"
            stroke="#c49b61"
            strokeWidth="4"
          />

          <circle cx="165" cy="378" r="7" fill="#e4c58e" />
          <circle cx="165" cy="389" r="4" fill="#a77f45" />

          {Array.from({ length: 9 }, (_, index) => (
            <path
              key={index}
              d={`M${165 + (index - 4) * 1.5} 394 Q${160 + (index - 4) * 3} 420 ${158 + (index - 4) * 4} 448`}
              fill="none"
              stroke="#d9b77e"
              strokeWidth="1.8"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

function CurtainValance() {
  return (
    <svg
      viewBox="0 0 390 145"
      preserveAspectRatio="none"
      className="absolute left-0 top-0 z-10 w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="valance-silk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff5e4" />
          <stop offset="50%" stopColor="#e6ceb0" />
          <stop offset="100%" stopColor="#c09b70" />
        </linearGradient>

        <linearGradient id="valance-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9c7747" />
          <stop offset="30%" stopColor="#e8c98f" />
          <stop offset="55%" stopColor="#fff0cb" />
          <stop offset="80%" stopColor="#c49c61" />
          <stop offset="100%" stopColor="#9c7747" />
        </linearGradient>
      </defs>

      {/* Shadow behind valance */}
      <path
        d="M0 0 H390 V80 Q340 150 285 80 Q230 150 195 80 Q140 150 85 80 Q35 150 0 80Z"
        fill="#9d7954"
      />

      {/* Main silk */}
      <path
        d="M0 0 H390 V67 Q340 132 285 67 Q230 132 195 67 Q140 132 85 67 Q35 132 0 67Z"
        fill="url(#valance-silk)"
      />

      {/* Silk highlights */}
      <path
        d="M0 12 Q35 85 85 12 Q140 85 195 12 Q230 85 285 12 Q340 85 390 12"
        fill="none"
        stroke="#fff9ed"
        strokeWidth="4"
        opacity=".85"
      />

      {/* Fine golden edge */}
      <path
        d="M0 67 Q35 132 85 67 Q140 132 195 67 Q230 132 285 67 Q340 132 390 67"
        fill="none"
        stroke="url(#valance-gold)"
        strokeWidth="5"
      />

      {/* Pearl border following the scalloped edge */}
      {/* {Array.from({ length: 49 }, (_, index) => {
        const x = index * (390 / 48);
        const y = 67 + 55 * Math.pow(Math.sin((Math.PI * x) / 390), 2);

        return (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r="3.4"
              fill="#fff8e9"
              stroke="#c29a61"
              strokeWidth="1"
            />
            <circle cx={x - 0.8} cy={y - 1} r="1" fill="#ffffff" opacity=".9" />
          </g>
        );
      })} */}
    </svg>
  );
}

export default function CurtainReveal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const timer = window.setTimeout(
      () => setIsOpen(true),
      reducedMotion ? 0 : 700,
    );

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      <CurtainPanel side="left" isOpen={isOpen} />
      <CurtainPanel side="right" isOpen={isOpen} />
      <CurtainValance />
    </div>
  );
}
