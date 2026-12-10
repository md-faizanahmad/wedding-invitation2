import type { ReactNode } from "react";
import CurtainHeader from "./CurtainHeader";
import FloralSideDecor from "./FloralSideDecor";

interface InvitationFrameProps {
  children: ReactNode;
  footer?: ReactNode;
}

export default function InvitationFrame({
  children,
  footer,
}: InvitationFrameProps) {
  return (
    <section className="relative isolate mx-auto flex min-h-svh w-full max-w-120 flex-col overflow-hidden bg-[#fffaf0]">
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-[#fffaf0]" />

      {/* Curtain decoration */}
      <CurtainHeader />

      {/* Floral decorations */}
      <FloralSideDecor side="left" />
      <FloralSideDecor side="right" />

      {/* Invitation content */}
      <div className="relative z-10 mx-auto w-full px-12 pb-6 pt-36 text-center sm:px-16">
        {children}
      </div>

      {/* Fountain footer */}
      {footer && (
        <div className="relative z-10 mx-auto mt-auto w-full px-6 pb-8">
          {footer}
        </div>
      )}
    </section>
  );
}
