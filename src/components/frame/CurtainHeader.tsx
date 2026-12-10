export default function CurtainHeader() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
      <svg
        viewBox="0 0 480 190"
        className="h-auto w-full"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="curtain-fabric" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fff4df" />
            <stop offset=".5" stopColor="#e8cfaa" />
            <stop offset="1" stopColor="#b99565" />
          </linearGradient>

          <linearGradient id="curtain-shadow" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#c9a77b" />
            <stop offset="1" stopColor="#8e704b" />
          </linearGradient>
        </defs>

        {/* Upper curtain */}
        <path
          d="M0 0H480V112
             Q420 185 360 112
             Q300 185 240 112
             Q180 185 120 112
             Q60 185 0 112Z"
          fill="url(#curtain-fabric)"
        />

        {/* Fabric folds */}
        <g stroke="#fff8e9" strokeWidth="3" opacity=".8">
          <path d="M25 0Q20 65 75 120" />
          <path d="M95 0Q105 75 120 112" />
          <path d="M170 0Q175 70 240 112" />
          <path d="M310 0Q305 70 240 112" />
          <path d="M385 0Q375 75 360 112" />
          <path d="M455 0Q460 65 405 120" />
        </g>

        {/* Scalloped gold valance */}
        <path
          d="M0 112
             Q60 185 120 112
             Q180 185 240 112
             Q300 185 360 112
             Q420 185 480 112
             L480 145
             Q420 205 360 145
             Q300 205 240 145
             Q180 205 120 145
             Q60 205 0 145Z"
          fill="url(#curtain-shadow)"
        />

        {/* Inner fabric highlight */}
        <path
          d="M0 112
             Q60 175 120 112
             Q180 175 240 112
             Q300 175 360 112
             Q420 175 480 112"
          stroke="#fff5e4"
          strokeWidth="5"
        />

        {/* Gold decorative trim */}
        <path
          d="M0 145
             Q60 205 120 145
             Q180 205 240 145
             Q300 205 360 145
             Q420 205 480 145"
          stroke="#f8e7c9"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
