export default function FountainIllustration() {
  return (
    <svg
      viewBox="0 0 260 190"
      className="h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="schedule-fountain-stone"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#fff5e2" />
          <stop offset="55%" stopColor="#d6c3a3" />
          <stop offset="100%" stopColor="#a88c69" />
        </linearGradient>

        <linearGradient
          id="schedule-fountain-water"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#d6e9dd" />
          <stop offset="50%" stopColor="#8eb8aa" />
          <stop offset="100%" stopColor="#537f78" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="130" cy="174" rx="88" ry="10" fill="#705b43" opacity=".18" />

      {/* Fountain pedestal */}
      <path
        d="M111 116 H149 L145 151 H115Z"
        fill="url(#schedule-fountain-stone)"
        stroke="#a78c68"
        strokeWidth="1.5"
      />
      <path d="M105 116 H155 L151 122 H109Z" fill="#b89a73" />

      {/* Basin */}
      <ellipse cx="130" cy="151" rx="91" ry="16" fill="#ad9270" />
      <path
        d="M39 137 Q130 118 221 137 L204 161 Q130 181 56 161Z"
        fill="url(#schedule-fountain-stone)"
        stroke="#a88c69"
        strokeWidth="2"
      />
      <path d="M52 138 Q130 122 208 138" stroke="#fff8e8" strokeWidth="3" />

      {/* Water */}
      <ellipse
        cx="130"
        cy="137"
        rx="75"
        ry="12"
        fill="url(#schedule-fountain-water)"
      />
      <ellipse
        cx="130"
        cy="137"
        rx="61"
        ry="7"
        stroke="#e7f2e9"
        strokeWidth="1.2"
        opacity=".9"
      />

      {/* Water ripples */}
      <g className="fountain-ripple">
        <ellipse
          cx="130"
          cy="133"
          rx="20"
          ry="4"
          stroke="#f5fff1"
          strokeWidth="1.3"
        />
      </g>
      <g className="fountain-ripple fountain-ripple-delay">
        <ellipse
          cx="130"
          cy="133"
          rx="35"
          ry="5"
          stroke="#e6f3e9"
          strokeWidth="1"
        />
      </g>

      {/* Central ornament */}
      <path
        d="M130 125 Q112 105 122 82 Q130 91 130 107 Q130 91 138 82 Q148 105 130 125Z"
        fill="url(#schedule-fountain-water)"
        stroke="#91b6a9"
        strokeWidth="1.3"
      />
      <path
        d="M130 121 Q125 101 130 90 Q135 101 130 121Z"
        fill="#eff8e9"
        opacity=".85"
      />
      <circle cx="130" cy="79" r="4" fill="#d8bd91" />

      {/* Water streams */}
      <g className="fountain-waterfall">
        <path
          d="M126 85 Q109 104 110 130"
          stroke="#e9f7ed"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M134 85 Q151 104 150 130"
          stroke="#e9f7ed"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Droplets */}
      <g className="fountain-droplets" fill="#dff5ed">
        <circle cx="117" cy="99" r="1.8" />
        <circle cx="145" cy="103" r="2" />
        <circle cx="128" cy="108" r="1.5" />
      </g>

      {/* Decorative basin trim */}
      <path d="M58 153 Q130 171 202 153" stroke="#fff4df" strokeWidth="1.5" />
    </svg>
  );
}
