import React from "react";
import { SCRUM_DAY_SITE, closingCta } from "@/data/ScrumDay/scrumDay";

export default function ClosingCta() {
  return (
    <section className="container px-4 xl:px-0 py-16 sm:py-20">
      <div className="bg-[#FAAD66] rounded-[30px] px-6 py-12 sm:px-12 sm:py-14 flex flex-wrap items-center justify-between gap-8">
        <div className="flex-1 basis-[28rem]">
          <h2 className="mb-3 font-primary font-normal text-7xl sm:text-8xl text-main">
            {closingCta.title}
          </h2>
          <p className="font-secondary text-base text-main">{closingCta.text}</p>
        </div>
        <a
          href={SCRUM_DAY_SITE}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-fill-neutral-strong px-7 py-4 font-secondary text-sm font-medium text-accentmain hover:opacity-90"
        >
          {closingCta.buttonText}
        </a>
      </div>
    </section>
  );
}
