import type { ReactNode } from "react";
import CurtainHeader from "./CurtainHeader";

interface InvitationFrameProps {
  children: ReactNode;
  footer?: ReactNode;
}

export default function InvitationFrame({
  children,
  footer,
}: InvitationFrameProps) {
  return (
    <section className="relative isolate mx-auto flex min-h-svh w-full max-w-[480px] flex-col overflow-hidden bg-[#fffaf0]">
      {/* Invitation background */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[#fffaf0]" />

      {/* Curtain header */}
      <CurtainHeader />

      {/* Left botanical decoration */}
      <div className="pointer-events-none absolute inset-y-36 left-0 z-0 w-12 opacity-70 sm:w-16">
        <svg
          viewBox="0 0 65 500"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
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

      {/* Right botanical decoration */}
      <div className="pointer-events-none absolute inset-y-36 right-0 z-0 w-12 scale-x-[-1] opacity-70 sm:w-16">
        <svg
          viewBox="0 0 65 500"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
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

      {/* Footer illustration */}
      {footer && (
        <div className="relative z-10 mx-auto mt-auto w-full px-6 pb-8">
          {footer}
        </div>
      )}
    </section>
  );
}
