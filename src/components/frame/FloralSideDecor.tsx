interface FloralSideDecorProps {
  side: "left" | "right";
}

export default function FloralSideDecor({ side }: FloralSideDecorProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-y-0 z-0 w-16 sm:w-20 ${
        side === "left" ? "left-0" : "right-0 scale-x-[-1]"
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 90 650"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main botanical stem */}
        <path
          d="M8 650 C65 500 12 390 60 270 C85 190 35 100 48 0"
          stroke="#78845b"
          strokeWidth="2"
        />

        {/* Leaves */}
        <g fill="#89976c" stroke="#65764d" strokeWidth="1.2">
          <path d="M45 95 C5 85 2 48 10 35 C42 45 55 69 45 95Z" />
          <path d="M43 96 Q22 67 10 35" stroke="#65764d" />

          <path d="M42 170 C75 130 83 147 82 162 C72 188 53 191 42 170Z" />
          <path d="M42 170 L82 162" />

          <path d="M31 275 C-3 250 4 225 13 215 C38 231 44 253 31 275Z" />
          <path d="M31 275 L13 215" />

          <path d="M48 365 C80 330 88 350 83 366 C68 389 52 386 48 365Z" />
          <path d="M48 365 L83 366" />

          <path d="M25 475 C-8 445 3 423 13 417 C37 437 39 458 25 475Z" />
          <path d="M25 475 L13 417" />

          <path d="M37 560 C72 525 82 545 76 560 C60 581 43 580 37 560Z" />
          <path d="M37 560 L76 560" />
        </g>

        {/* Small floral clusters */}
        <g fill="#e9c6ae" stroke="#b98d72" strokeWidth="1">
          <circle cx="48" cy="110" r="5" />
          <circle cx="39" cy="119" r="5" />
          <circle cx="57" cy="119" r="5" />
          <circle cx="48" cy="128" r="5" />

          <circle cx="22" cy="310" r="5" />
          <circle cx="13" cy="319" r="5" />
          <circle cx="31" cy="319" r="5" />
          <circle cx="22" cy="328" r="5" />

          <circle cx="55" cy="420" r="5" />
          <circle cx="46" cy="429" r="5" />
          <circle cx="64" cy="429" r="5" />
          <circle cx="55" cy="438" r="5" />
        </g>

        {/* Flower centers */}
        <g fill="#b58a53">
          <circle cx="48" cy="119" r="3" />
          <circle cx="22" cy="319" r="3" />
          <circle cx="55" cy="429" r="3" />
        </g>
      </svg>
    </div>
  );
}
