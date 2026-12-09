"use client";

import { invitation } from "@/data/invitation";
import useScratchReveal from "@/hooks/useScratchReveal";

export default function ScratchReveal() {
  const {
    canvasRef,
    isRevealed,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleLostPointerCapture,
    revealWithoutScratching,
  } = useScratchReveal();

  return (
    <section className="flex min-h-[85svh] flex-col items-center justify-center bg-[#f8f2e8] px-6 py-10 text-center">
      <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-[#806b49]">
        A little surprise awaits
      </p>

      <h2 className="mt-4 font-heading text-4xl italic text-[#46513c]">
        Scratch to Reveal
      </h2>

      <p className="mt-3 max-w-xs font-body text-sm leading-6 text-[#625640]">
        Gently rub the golden heart with your finger to discover your surprise.
      </p>

      <div className="relative mt-8 aspect-square w-full max-w-[290px]">
        {/* Hidden message */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
          <span className="text-3xl text-[#a17d43]">♥</span>

          <p className="mt-3 font-heading text-2xl italic text-[#46513c]">
            Save the Date
          </p>

          <p className="mt-2 font-heading text-xl text-[#625640]">
            {invitation.event.date}
          </p>

          <p className="mt-3 font-body text-xs leading-5 text-[#625640]">
            We can&apos;t wait to celebrate with you!
          </p>
        </div>

        {/* Interactive scratch canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handleLostPointerCapture}
          className={`absolute inset-0 h-full w-full touch-none select-none ${
            isRevealed
              ? "pointer-events-none opacity-0 transition-opacity duration-700"
              : "cursor-crosshair"
          }`}
          aria-label="Scratch the golden heart to reveal the wedding date"
        />
      </div>

      <p className="mt-6 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#806b49]">
        {isRevealed ? "Surprise revealed ♥" : "Scratch the golden heart"}
      </p>

      {!isRevealed && (
        <button
          type="button"
          onClick={revealWithoutScratching}
          className="mt-4 text-xs font-medium text-[#806b49] underline underline-offset-4 transition-colors hover:text-[#46513c]"
        >
          Reveal without scratching
        </button>
      )}
    </section>
  );
}
