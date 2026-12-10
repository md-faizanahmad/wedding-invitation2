import type { ReactNode } from "react";

interface InvitationFrameProps {
  children: ReactNode;
  footer?: ReactNode;
}

export default function InvitationFrame({
  children,
  footer,
}: InvitationFrameProps) {
  return (
    <section className="relative isolate mx-auto min-h-svh w-full max-w-120 overflow-hidden bg-[#f5ead8]">
      {/* Ivory invitation background */}
      <div className="absolute inset-0 -z-10 bg-[#fffaf0]" />

      {/* Decorative curtain header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
        <svg
          viewBox="0 0 480 150"
          className="h-auto w-full"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="curtain" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#f8e7cd" />
              <stop offset="1" stopColor="#c5a477" />
            </linearGradient>
          </defs>

          <path
            d="M0 0H480V105 Q420 155 360 92 Q300 155 240 92 Q180 155 120 92 Q60 155 0 105Z"
            fill="url(#curtain)"
          />
          <path
            d="M0 105 Q60 155 120 92 Q180 155 240 92 Q300 155 360 92 Q420 155 480 105"
            stroke="#a88758"
            strokeWidth="5"
          />
          <path
            d="M0 112 Q60 162 120 101 Q180 162 240 101 Q300 162 360 101 Q420 162 480 112"
            stroke="#fff4e1"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Botanical side decorations */}
      <div className="pointer-events-none absolute inset-y-24 left-0 z-0 w-12 opacity-70 sm:w-16">
        <svg viewBox="0 0 65 500" className="h-full w-full" fill="none">
          <path d="M5 490 Q45 300 22 20" stroke="#78845b" strokeWidth="2" />
          <g fill="#87966a" stroke="#65764d" strokeWidth="1">
            <path d="M22 90 Q-5 55 3 35 Q30 42 22 90Z" />
            <path d="M25 155 Q55 120 58 140 Q52 169 25 155Z" />
            <path d="M27 235 Q-2 202 5 185 Q32 194 27 235Z" />
            <path d="M30 320 Q58 285 62 307 Q55 333 30 320Z" />
            <path d="M22 405 Q-5 375 5 355 Q31 370 22 405Z" />
          </g>
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-y-24 right-0 z-0 w-12 scale-x-[-1] opacity-70 sm:w-16">
        <svg viewBox="0 0 65 500" className="h-full w-full" fill="none">
          <path d="M5 490 Q45 300 22 20" stroke="#78845b" strokeWidth="2" />
          <g fill="#87966a" stroke="#65764d" strokeWidth="1">
            <path d="M22 90 Q-5 55 3 35 Q30 42 22 90Z" />
            <path d="M25 155 Q55 120 58 140 Q52 169 25 155Z" />
            <path d="M27 235 Q-2 202 5 185 Q32 194 27 235Z" />
            <path d="M30 320 Q58 285 62 307 Q55 333 30 320Z" />
            <path d="M22 405 Q-5 375 5 355 Q31 370 22 405Z" />
          </g>
        </svg>
      </div>

      {/* Main invitation content */}
      <div className="relative z-10 mx-auto w-full px-12 pb-6 pt-36 text-center sm:px-16">
        {children}
      </div>

      {/* Fountain and floral footer */}
      {footer && (
        <div className="relative z-10 mx-auto w-full px-6 pb-8">{footer}</div>
      )}
    </section>
  );
}
