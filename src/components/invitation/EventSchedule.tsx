import { invitation } from "@/data/invitation";
import FountainIllustration from "./FountainIllustration";

export default function EventSchedule() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f5eee4] px-6 pb-4 pt-20">
      <div className="relative z-10 mx-auto max-w-xl">
        <div className="text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-[#9b8060]">
            Save the Moments
          </p>

          <h2 className="mt-3 font-heading text-4xl text-[#514333]">
            Wedding Events
          </h2>

          <p className="mt-3 font-body text-sm leading-6 text-[#897762]">
            A day filled with love, traditions and celebrations.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-sm">
          <div className="relative space-y-9">
            <div className="absolute bottom-2 left-[5px] top-2 w-px bg-[#c9b69f]" />

            {invitation.schedule.map((event, index) => (
              <div key={`${event.title}-${index}`} className="relative pl-10">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-[#f5eee4] bg-[#a58a65] ring-1 ring-[#c9b69f]" />

                <p className="font-body text-xs uppercase tracking-[0.2em] text-[#a18460]">
                  {event.time}
                </p>

                <h3 className="mt-1 font-heading text-2xl text-[#514333]">
                  {event.title}
                </h3>

                <p className="mt-1 font-body text-sm leading-6 text-[#897762]">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative fountain below event content */}
      <div className="pointer-events-none relative mx-auto mt-5 w-full max-w-[260px]">
        <FountainIllustration />
      </div>
    </section>
  );
}
