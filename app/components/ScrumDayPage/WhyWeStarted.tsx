import React from "react";
import Eyebrow from "./Eyebrow";
import { whyWeStarted } from "@/data/ScrumDay/scrumDay";

export default function WhyWeStarted() {
  return (
    <section className="container px-4 xl:px-0 pt-16 sm:pt-24 pb-8 sm:pb-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <Eyebrow className="mb-3">{whyWeStarted.eyebrow}</Eyebrow>
        <h2 className="font-primary font-normal text-5xl sm:text-7xl text-main">
          {whyWeStarted.title}
        </h2>
      </div>
      <div className="flex flex-col gap-4 font-secondary text-base text-body">
        {whyWeStarted.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}
