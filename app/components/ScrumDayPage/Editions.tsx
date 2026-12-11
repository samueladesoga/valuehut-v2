import Image from "next/image";
import React from "react";
import Eyebrow from "./Eyebrow";
import { SCRUM_DAY_SITE, editions, gallery } from "@/data/ScrumDay/scrumDay";

export default function Editions() {
  return (
    <section className="bg-fill-neutral-strong">
      <div className="container px-4 xl:px-0 py-16 sm:py-24">
        <Eyebrow tone="orange" className="mb-3">
          Editions
        </Eyebrow>
        <h2 className="mb-10 font-primary font-normal text-5xl sm:text-7xl text-accentmain">
          From a first gathering to a fixture in the calendar
        </h2>

        <div className="grid gap-5 md:grid-cols-3 mb-10">
          {editions.map((edition) =>
            edition.upcoming ? (
              <div
                key={edition.year}
                className="bg-[#FAAD66] rounded-[21px] p-8 flex flex-col text-main"
              >
                <p className="font-primary text-8xl leading-none">{edition.year}</p>
                <h3 className="mt-4 mb-2 font-primary font-normal text-2xl">{edition.theme}</h3>
                <p className="mb-5 font-secondary text-xs">{edition.when}</p>
                <a
                  href={SCRUM_DAY_SITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto self-start bg-fill-neutral-strong text-accentmain font-secondary text-xs font-medium rounded-full px-5 py-3 hover:opacity-90"
                >
                  Details on scrumday.ng ↗
                </a>
              </div>
            ) : (
              <div key={edition.year} className="border border-white/20 rounded-[21px] p-8">
                <p className="font-primary text-8xl leading-none text-[#FAAD66]">{edition.year}</p>
                <h3 className="mt-4 mb-2 font-primary font-normal text-2xl text-accentmain">
                  {edition.theme}
                </h3>
                <p className="font-secondary text-xs text-[#D9E3E8]">
                  {edition.when}
                  {edition.summary && (
                    <>
                      <br />
                      {edition.summary}
                    </>
                  )}
                </p>
              </div>
            )
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {gallery.map((img) => (
            <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
