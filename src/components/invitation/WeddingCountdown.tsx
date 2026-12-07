"use client";

import { useEffect, useState } from "react";
import { invitation } from "@/data/invitation";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: number): TimeLeft {
  const difference = Math.max(0, target - Date.now());

  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
}

export default function WeddingCountdown() {
  const target = new Date(invitation.event.dateTime).getTime();

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(target));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [target]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  const isComplete =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  return (
    <section className="flex min-h-[55svh] flex-col items-center justify-center bg-[#f5eddf] px-6 py-16 text-center">
      <p className="font-body text-[10px] uppercase tracking-[0.3em] text-[#8b795a]">
        Counting down to forever
      </p>

      <h2 className="mt-4 font-heading text-4xl italic text-[#687454]">
        The Big Day
      </h2>

      <div className="my-7 flex w-full max-w-sm justify-center gap-3 sm:gap-6">
        {units.map((unit) => (
          <div key={unit.label} className="min-w-0 flex-1">
            <div className="flex aspect-square items-center justify-center border border-[#c9b990] bg-[#fffaf2]">
              <span className="font-heading text-3xl tabular-nums text-[#687454] sm:text-4xl">
                {String(unit.value).padStart(2, "0")}
              </span>
            </div>

            <p className="mt-2 font-body text-[9px] uppercase tracking-wider text-[#827966]">
              {unit.label}
            </p>
          </div>
        ))}
      </div>

      <p className="font-heading text-xl italic text-[#8b795a]">
        {isComplete ? "Today is the day! ♥" : invitation.event.date}
      </p>
    </section>
  );
}
