"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import type { HeroSectionProps } from "@/data/Home/HeroSection";
import Image from "next/image";

const HeroSection = ({
  title,
  titleEnd,
  subtitle,
  buttonText,
  buttonLink,
  showRating,
  ratingText,
  ratingDetails,
  ratingLink,
  backgroundImage,
}: HeroSectionProps) => {
  return (
    <section className="w-full relative ">
      <Image
        src={backgroundImage}
        layout="fill"
        className="object-center object-cover pointer-events-none"
        alt={titleEnd ? `${title} ${titleEnd}` : title}
        priority
      />
      <div className="bg-gradient-custom relative z-1 min-h-[100svh] flex">
        <div className="container w-full flex font-primary items-end px-6 2xl:px-0 pt-[120px] pb-10 md:pb-14">
          <div className="flex flex-col w-full max-w-[1280px] text-accentmain">
            <h1 className="font-primary font-semibold text-[clamp(40px,12vw,54px)] md:text-[clamp(42px,7.4vw,112px)] leading-[0.95] tracking-[-0.035em] [font-variation-settings:'opsz'_96] max-w-[9.8em] mb-[18px] md:mb-7">
              {title}
              {titleEnd && (
                <>
                  {" "}
                  <span className="md:whitespace-nowrap">{titleEnd}</span>
                </>
              )}
            </h1>
            <p className="font-secondary text-[clamp(17px,1.45vw,20px)] leading-[1.5] max-w-[48ch] opacity-90 mb-[26px] md:mb-[34px]">
              {subtitle}
            </p>
            {buttonText && (
              <div className="flex flex-wrap items-center gap-[22px] md:gap-7">
                {buttonText && buttonLink && (
                  <a
                    href={buttonLink}
                    target={buttonLink.startsWith("http") ? "_blank" : undefined}
                    rel={buttonLink.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#faad66] px-[26px] py-[15px] font-secondary text-base font-semibold leading-none text-[#032432] transition duration-200 hover:-translate-y-px hover:bg-[#ffbd80]"
                  >
                    {buttonText}
                  </a>
                )}
              </div>
            )}
          </div>

          {showRating && (
            <div className="hidden md:block">
              <p className="text-accentmain text-base font-medium gap-3 inline-flex">
                {ratingText}
                <span className="flex flex-row gap-1" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Image
                      key={i}
                      src={"/Assets/rating.svg"}
                      alt=""
                      width={20}
                      height={19}
                    />
                  ))}
                </span>
              </p>
              <p className="text-accentmain font-normal text-sm">
                {ratingLink ? (
                  <a
                    href={ratingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:opacity-80"
                  >
                    {ratingDetails}
                  </a>
                ) : (
                  ratingDetails
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
