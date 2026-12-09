import FloralDecoration from "./FloralDecoration";

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

const envelopeTexture = {
  backgroundImage: `
    radial-gradient(ellipse at 20% 20%, rgba(205, 207, 165, 0.16), transparent 45%),
    radial-gradient(ellipse at 80% 80%, rgba(35, 45, 29, 0.22), transparent 50%),
    repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, transparent 1px, transparent 3px),
    linear-gradient(135deg, #858b6c 0%, #727d60 45%, #58644b 100%)
  `,
};

export default function Envelope({ isOpen, onOpen }: EnvelopeProps) {
  return (
    <div
      className="relative mx-auto aspect-9/16 w-full max-w-90 overflow-visible perspective-[1400px]"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Envelope interior */}
      <div className="absolute inset-0 bg-[#e9ddc7] shadow-inner" />

      {/* Left door */}
      <div
        className={`absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden border-r border-[#d9d0b1]/40 shadow-[inset_-8px_0_20px_rgba(35,40,25,0.12)] transition-transform duration-[1600ms] ease-in-out transform-3d ${
          isOpen ? "transform-[rotateY(-105deg)]" : "transform-[rotateY(0deg)]"
        }`}
        style={{
          ...envelopeTexture,
          transformOrigin: "left center",
          backfaceVisibility: "hidden",
        }}
      >
        <div className="absolute inset-2 border border-[#e4dfc1]/30" />
        <div className="absolute inset-4 border border-[#39452f]/15" />

        <FloralDecoration className="absolute -left-8 top-8 w-40 opacity-25" />
        <FloralDecoration
          flip
          className="absolute -bottom-8 -right-10 w-40 rotate-180 opacity-25"
        />

        <div className="absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-black/10" />
      </div>

      {/* Right door */}
      <div
        className={`absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden shadow-[inset_8px_0_20px_rgba(35,40,25,0.12)] transition-transform duration-[1600ms] ease-in-out transform-3d ${
          isOpen ? "transform-[rotateY(105deg)]" : "transform-[rotateY(0deg)]"
        }`}
        style={{
          ...envelopeTexture,
          transformOrigin: "right center",
          backfaceVisibility: "hidden",
        }}
      >
        <div className="absolute inset-2 border border-[#e4dfc1]/30" />
        <div className="absolute inset-4 border border-[#39452f]/15" />

        <FloralDecoration
          flip
          className="absolute -right-8 top-8 w-40 opacity-25"
        />
        <FloralDecoration className="absolute -bottom-8 -left-10 w-40 rotate-180 opacity-25" />

        <div className="absolute inset-0 bg-linear-to-bl from-white/10 via-transparent to-black/10" />
      </div>

      {/* Centre invitation seal */}
      <button
        type="button"
        onClick={onOpen}
        disabled={isOpen}
        aria-label="Tap to open wedding invitation"
        className={`absolute left-1/2 top-1/2 z-30 flex size-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center overflow-hidden rounded-full border-[5px] border-double border-[#c5ad85] bg-[radial-gradient(circle_at_35%_25%,#fff8e9,#e9d8bd_75%)] text-[#766447] shadow-[0_5px_15px_rgba(25,30,20,0.3),inset_0_2px_5px_rgba(255,255,255,0.8)] transition-all duration-500 hover:scale-105 ${
          isOpen ? "scale-75 opacity-0" : "scale-100 opacity-100"
        }`}
        style={{
          clipPath:
            "polygon(50% 0%, 61% 7%, 75% 3%, 82% 15%, 95% 20%, 93% 35%, 100% 50%, 93% 65%, 95% 80%, 82% 85%, 75% 97%, 61% 93%, 50% 100%, 39% 93%, 25% 97%, 18% 85%, 5% 80%, 7% 65%, 0% 50%, 7% 35%, 5% 20%, 18% 15%, 25% 3%, 39% 7%)",
        }}
      >
        {/* Bride and groom monogram */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute ms-15  top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-heading text-[3.5rem] italic tracking-[-0.12em] text-[#a21c07]/25"
        >
          F&F
        </span>

        {/* Seal text */}
        <span className="relative z-10 font-heading text-2xl">✦</span>

        <span className="relative z-10 mt-1 font-heading text-xs font-medium tracking-[0.18em]">
          TAP TO
        </span>

        <span className="relative z-10 font-heading text-sm tracking-[0.18em]">
          OPEN
        </span>

        <span className="relative z-10 mt-1 font-heading text-xl">❀</span>
      </button>
    </div>
  );
}
