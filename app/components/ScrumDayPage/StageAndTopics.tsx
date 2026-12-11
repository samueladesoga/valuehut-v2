import React from "react";
import Eyebrow from "./Eyebrow";
import { discussionTopics, speakerOrganisations } from "@/data/ScrumDay/scrumDay";

export default function StageAndTopics() {
  return (
    <section className="container px-4 xl:px-0 py-16 sm:py-24 grid gap-6 lg:grid-cols-2">
      <div className="bg-[#E5EEF7] rounded-[21px] p-8 sm:p-10">
        <Eyebrow className="mb-3">Who has been on stage</Eyebrow>
        <h3 className="mb-5 font-primary font-normal text-6xl text-main">
          Practitioners from inside the organisations doing the work
        </h3>
        <ul className="flex flex-wrap gap-2">
          {speakerOrganisations.map((org) => (
            <li
              key={org}
              className="bg-white rounded-full px-3.5 py-2 font-secondary text-xs font-medium text-main"
            >
              {org}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-[#FFF4EC] rounded-[21px] p-8 sm:p-10">
        <Eyebrow tone="rust" className="mb-3">
          What the room talked about
        </Eyebrow>
        <h3 className="mb-5 font-primary font-normal text-6xl text-main">
          The real problems behind product delivery in Africa
        </h3>
        <ul className="list-disc pl-5 flex flex-col gap-2 font-secondary text-sm text-body">
          {discussionTopics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
