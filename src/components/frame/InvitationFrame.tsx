import type { ReactNode } from "react";
import CurtainHeader from "./CurtainHeader";
import FloralSideDecor from "./FloralSideDecor";
import FountainFooter from "./FountainFooter";

interface InvitationFrameProps {
  children: ReactNode;
}

export default function InvitationFrame({ children }: InvitationFrameProps) {
  return (
    <section className="relative isolate mx-auto flex min-h-svh w-full max-w-120 flex-col overflow-hidden bg-[#fffaf0]">
      {/* Ivory background */}
      <div className="absolute inset-0 z-0 bg-[#fffaf0]" />

      {/* Decorative header */}
      <CurtainHeader />

      {/* Botanical borders */}
      <FloralSideDecor side="left" />
      <FloralSideDecor side="right" />

      {/* Invitation content */}
      <div className="relative z-10 mx-auto w-full px-12 pb-4 pt-36 text-center sm:px-16">
        {children}
      </div>

      {/* Fountain footer */}
      <div className="relative z-10 mt-auto pb-6">
        <FountainFooter />
      </div>
    </section>
  );
}
