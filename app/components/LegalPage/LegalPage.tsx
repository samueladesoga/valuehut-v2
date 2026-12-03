import React from "react";

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

// Shared layout for long-form legal text (privacy policy, terms).
export default function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
  return (
    <div className="bg-[#f5f5f5]">
      <div className="container px-6 2xl:px-0 pt-32 pb-20 sm:pt-40">
        <article className="mx-auto max-w-[760px] rounded-3xl bg-white p-6 sm:p-12 font-secondary text-main">
          <h1 className="font-primary text-5xl sm:text-6xl font-semibold tracking-tight text-[#141834]">
            {title}
          </h1>
          <p className="mt-4 text-sm opacity-70">Last updated: {lastUpdated}</p>
          <div
            className="mt-10 text-base leading-7
              [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-primary [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#141834]
              [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold
              [&_p]:mb-4
              [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2
              [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:opacity-80"
          >
            {children}
          </div>
        </article>
      </div>
    </div>
  );
}
