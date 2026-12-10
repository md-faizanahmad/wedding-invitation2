import { invitation } from "@/data/invitation";
import WeddingStage from "./WeddingStage";
import CurtainReveal from "./CurtainReveal";
import ScratchReveal from "./ScratchReveal";
import WeddingCountdown from "./WeddingCountdown";
import VenueSection from "./VenueSection";
import EventSchedule from "./EventSchedule";
import RSVPSection from "./RSVPSection";
import Image from "next/image";

export default function InvitationReveal() {
  const { couple, event, messages, families } = invitation;

  return (
    // <main className="relative  z-10 mx-auto flex min-h-svh w-full max-w-97.5 flex-col items-center justify-center px-5 py-16 text-center sm:px-7">
    <main className="relative z-10 mx-auto flex min-h-svh w-full max-w-97.5 flex-col items-center justify-center overflow-hidden bg-[#e5e1d2] shadow-[0_0_35px_rgba(70,65,43,0.18),inset_1px_0_8px_rgba(255,255,255,0.45),inset_-1px_0_8px_rgba(80,65,40,0.10)] text-center">
      <WeddingStage />
      <CurtainReveal />

      {/* Main invitation */}
      {/* <section className="relative z-10 mx-auto flex min-h-svh w-full max-w-97.5 flex-col items-center justify-center px-5 py-16 text-center"> */}

      <section className="relative isolate flex min-h-svh w-full flex-col items-center justify-center overflow-hidden border-x border-[#cbb995] px-5 py-16 text-center">
        {/* Courtyard background */}
        {/* Courtyard background */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/fountain.png"
            alt="Elegant wedding courtyard with a fountain and floral garden"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-center"
          />
        </div>

        {/* Soft ivory overlay for readability */}
        <div className="absolute inset-0 -z-10 bg-[#fffaf0]/55" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-md">
          <p className="font-heading text-lg italic text-[#596044]">
            We&apos;re getting married
          </p>

          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#a68b5d]" />
            <span className="text-sm text-[#a17d43]">♥</span>
            <span className="h-px w-12 bg-[#a68b5d]" />
          </div>

          <h1 className="font-heading text-4xl font-semibold italic text-[#35432f] sm:text-5xl">
            {couple.firstName}
          </h1>

          <span className="my-3 block font-heading text-2xl italic text-[#a17d43]">
            &
          </span>

          <h2 className="font-heading text-5xl font-semibold italic text-[#35432f]">
            {couple.secondName}
          </h2>

          {/* Family details */}
          <div className="mt-8 grid w-full grid-cols-2 gap-4 sm:gap-5">
            <div className="min-w-0">
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68583e]">
                {families.bride.label}
              </p>
              <p className="mt-2 wrap-break-word font-heading text-sm italic leading-6 text-[#494536] sm:text-base">
                {families.bride.names}
              </p>
            </div>

            <div className="min-w-0">
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68583e]">
                {families.groom.label}
              </p>
              <p className="mt-2 wrap-break-word font-heading text-sm italic leading-6 text-[#494536] sm:text-base">
                {families.groom.names}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-2 font-heading text-base italic text-[#514b3b]">
            <p>{messages.invitation}</p>
            <p>{messages.request}</p>
          </div>

          {/* Event details */}
          <div className="mt-8 space-y-2 font-body text-xs tracking-[0.08em] text-[#494536]">
            <p className="font-bold uppercase text-[#35432f]">{event.date}</p>
            <p>{event.time}</p>
            <p className="pt-3 font-bold uppercase text-[#35432f]">
              {event.venue}
            </p>
            <p className="normal-case tracking-normal">{event.address}</p>
          </div>

          <p className="mt-8 font-heading text-lg italic text-[#514b3b]">
            {messages.closing}
          </p>

          <span className="mt-10 block animate-bounce text-xl text-[#9b7843]">
            ↓
          </span>

          <p className="mt-2 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#596044]">
            Scroll for details
          </p>
        </div>
      </section>

      {/* Ceremony details */}
      <section className="relative z-10 mx-auto flex min-h-[75svh] w-full max-w-97.5 flex-col items-center justify-center px-5 py-5 text-center sm:px-7">
        <p className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-[#806b49]">
          Save the date
        </p>

        <div className="my-5 h-px w-16 bg-[#ad956b]" />

        <h2 className="font-heading text-4xl font-semibold italic text-[#3f4937]">
          Wedding Ceremony
        </h2>

        <p className="mt-6 font-heading text-2xl font-medium text-[#625640]">
          {event.date}
        </p>

        <p className="mt-3 font-body text-sm tracking-widest text-[#514a3b]">
          {event.time}
        </p>

        <div className="my-8 text-2xl text-[#a17d43]">❀</div>

        <h3 className="font-heading text-2xl font-semibold italic text-[#3f4937]">
          {event.venue}
        </h3>

        <p className="mt-3 max-w-65 font-body text-sm leading-7 text-[#514a3b]">
          {event.address}
        </p>

        <p className="mt-10 font-heading text-lg italic text-[#625640]">
          We look forward to celebrating with you.
        </p>
      </section>

      <ScratchReveal />
      <WeddingCountdown />
      <VenueSection />
      <EventSchedule />
      <RSVPSection />
    </main>
  );
}
