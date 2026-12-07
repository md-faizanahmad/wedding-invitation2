import FloralDecoration from "./FloralDecoration";

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export default function Envelope({ isOpen, onOpen }: EnvelopeProps) {
  return (
    <div className="relative mx-auto aspect-9/16 w-full max-w-90 perspective-[1400px]">
      {/* Interior visible behind the doors */}
      <div className="absolute inset-0 bg-[#e9ddc7]" />

      {/* Left door */}
      <div
        className={`absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden border-r border-[#d4cbb0]/70 bg-linear-to-br from-[#858c70] via-[#737d61] to-[#56634d] shadow-inner transition-transform duration-1600 ease-in-out transform-3d ${
          isOpen ? "transform-[rotateY(-105deg)]" : "transform-[rotateY(0deg)]"
        }`}
        style={{ transformOrigin: "left center" }}
      >
        <div className="absolute inset-2 border border-[#c6c2a0]/40" />
        <FloralDecoration className="absolute -left-8 top-10 w-40 rotate-[-15deg] opacity-40" />
        <FloralDecoration
          flip
          className="absolute -bottom-8 -right-10 w-40 rotate-180 opacity-40"
        />
      </div>

      {/* Right door */}
      <div
        className={`absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden bg-linear-to-bl from-[#858c70] via-[#737d61] to-[#56634d] shadow-inner transition-transform duration-1600 ease-in-out transform-3d ${
          isOpen ? "transform-[rotateY(105deg)]" : "transform-[rotateY(0deg)]"
        }`}
        style={{ transformOrigin: "right center" }}
      >
        <div className="absolute inset-2 border border-[#c6c2a0]/40" />
        <FloralDecoration
          flip
          className="absolute -right-8 top-10 w-40 rotate-15 opacity-40"
        />
        <FloralDecoration className="absolute -bottom-8 -left-10 w-40 rotate-180 opacity-40" />
      </div>

      {/* Centre opening plaque */}
      <button
        type="button"
        onClick={onOpen}
        disabled={isOpen}
        aria-label="Tap to open wedding invitation"
        className={`absolute left-1/2 top-1/2 z-30 flex min-h-28 min-w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border-2 border-[#c7aa83] bg-[#f3e7d3] px-5 py-4 text-[#766447] shadow-[0_5px_20px_rgba(35,30,20,0.25)] transition-all duration-500 ${
          isOpen ? "scale-75 opacity-0" : "scale-100 opacity-100"
        }`}
        style={{
          clipPath:
            "polygon(50% 0%, 62% 5%, 75% 2%, 82% 13%, 95% 20%, 92% 35%, 100% 50%, 92% 65%, 95% 80%, 82% 87%, 75% 98%, 62% 95%, 50% 100%, 38% 95%, 25% 98%, 18% 87%, 5% 80%, 8% 65%, 0% 50%, 8% 35%, 5% 20%, 18% 13%, 25% 2%, 38% 5%)",
        }}
      >
        <span className="font-heading text-lg italic">✦</span>
        <span className="mt-1 font-heading text-sm tracking-widest">
          TAP TO OPEN
        </span>
        <span className="mt-1 font-heading text-lg">❀</span>
      </button>
    </div>
  );
}
