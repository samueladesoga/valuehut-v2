import Image from "next/image";
import React from "react";
import Eyebrow from "./Eyebrow";
import {
  SCRUM_DAY_PLAYLIST,
  SCRUM_DAY_PLAYLIST_COUNT,
  Talk,
  featuredTalks,
} from "@/data/ScrumDay/scrumDay";

function TalkCard({ talk, lead = false }: { talk: Talk; lead?: boolean }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${talk.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col gap-2.5 ${lead ? "lg:flex-row lg:items-center lg:gap-10" : ""}`}
    >
      <div
        className={`relative aspect-video overflow-hidden rounded-2xl bg-fill-brand-primary ${lead ? "lg:w-3/5 shrink-0" : ""}`}
      >
        <Image
          src={`https://i.ytimg.com/vi/${talk.id}/hqdefault.jpg`}
          alt=""
          fill
          sizes={lead ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-[#FAAD66]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M7 4l14 8-14 8z" fill="#0F0F0F" />
          </svg>
        </span>
        <span className="absolute right-3 bottom-3 rounded bg-black/70 px-2 py-0.5 font-secondary text-2xs text-white">
          {talk.duration}
        </span>
      </div>
      <div>
        <h3
          className={`font-primary font-normal text-main group-hover:underline underline-offset-4 ${lead ? "text-xl lg:text-6xl" : "text-xl"}`}
        >
          {talk.title}
        </h3>
        <p className="mt-1 font-secondary text-xs text-secondary">{talk.speaker}</p>
      </div>
    </a>
  );
}

export default function Talks() {
  const [lead, ...rest] = featuredTalks;
  const playlistLabel = `Watch all ${SCRUM_DAY_PLAYLIST_COUNT} talks on YouTube ↗`;

  return (
    <section id="watch" className="container px-4 xl:px-0 py-16 sm:py-24 scroll-mt-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow className="mb-3">On film · Scrum Day Nigeria 2026</Eyebrow>
          <h2 className="font-primary font-normal text-5xl sm:text-7xl text-main">
            Watch the talks
          </h2>
        </div>
        <a
          href={SCRUM_DAY_PLAYLIST}
          target="_blank"
          rel="noopener noreferrer"
          className="font-secondary text-xs font-semibold text-[#05688F] hover:text-[#032432]"
        >
          Full playlist on YouTube ↗
        </a>
      </div>

      <TalkCard talk={lead} lead />

      <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((talk) => (
          <TalkCard key={talk.id} talk={talk} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href={SCRUM_DAY_PLAYLIST}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-fill-neutral-strong px-6 py-3 font-secondary text-xs font-medium text-accentmain hover:opacity-90"
        >
          {playlistLabel}
        </a>
      </div>
    </section>
  );
}
