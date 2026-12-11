import React from "react";
import Eyebrow from "./Eyebrow";
import { attendance, impactStats } from "@/data/ScrumDay/scrumDay";

export default function ImpactStats() {
  return (
    <section className="container px-4 xl:px-0 pt-8">
      <div className="bg-fill-neutral-strong rounded-3xl px-6 py-12 sm:px-12 sm:py-14">
        <Eyebrow tone="orange" className="mb-8">
          Impact so far
        </Eyebrow>
        <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat) => (
            <div key={stat.value} className="flex flex-col-reverse">
              <dt className="mt-2.5 font-secondary text-sm text-accentsecondary">
                {stat.label}
              </dt>
              <dd className="font-primary text-[56px] sm:text-[72px] leading-none text-[#FAAD66]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 flex flex-col gap-3" aria-label="Attendance by year">
          {attendance.map((row) => (
            <div key={row.year} className="flex items-center gap-4 font-secondary text-xs">
              <span className="w-12 shrink-0 text-[#B9CDD6]">{row.year}</span>
              {row.percent !== undefined ? (
                <div
                  className={`h-7 rounded ${row.year === "2026" ? "bg-[#FAAD66]" : "bg-fill-brand-primary"}`}
                  style={{ width: `${row.percent}%` }}
                />
              ) : (
                <div className="h-6 flex-1 rounded border-2 border-dashed border-[#B9CDD6]" />
              )}
              <span className="shrink-0 text-accentmain">{row.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
