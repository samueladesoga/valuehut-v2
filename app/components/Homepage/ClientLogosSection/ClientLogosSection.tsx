"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { ProofStat } from "@/data/shared/proofStats";

interface Logo {
  url: string;
  title: string;
}

interface LogosDataProps {
  logos: Logo[];
  stats?: ProofStat[];
}

const ClientLogosSection = ({ logos, stats = [] }: LogosDataProps) => {
  const [paused, setPaused] = useState(false);
  return (
    <div className="client-logos-container container flex flex-col justify-center items-center text-center p-6 pt-16 pb-6 sm:pb-8 font-secondary font-medium">
      <div className="flex justify-center">
        <p className="text-[16px] leading-[24px] flex justify-center w-60 font-semibold mb-6">
        We are proud to have worked with these clients.
        </p>
      </div>
      <div className="logos-wrapper-container group w-2/4 overflow-hidden">
        <div className="flex gap-8 sm:gap-20 overflow-hidden">
          {/* Two identical strips scroll side by side for a seamless loop; the
              second is only visual, so screen readers hear each logo once. */}
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex flex-shrink-0 gap-8 sm:gap-20 animate-logo-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
              style={paused ? { animationPlayState: "paused" } : undefined}
            >
              {logos.map((logo: Logo, index: number) => (
                <div
                  key={`${logo.url}-${index}`}
                  className="flex-shrink-0 h-20 w-20 flex justify-center items-center overflow-hidden"
                >
                  <Image
                    src={logo.url}
                    alt={copy === 0 ? `Logo of ${logo.title}` : ""}
                    width={200}
                    height={200}
                    className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-[filter] duration-300"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {logos.length > 0 && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="mt-4 font-secondary text-xs text-secondary underline underline-offset-4 rounded-sm motion-reduce:hidden hover:text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D]"
        >
          {paused ? "Play logo animation" : "Pause logo animation"}
        </button>
      )}
      {stats.length > 0 && (
        <div className="flex justify-center gap-14 sm:gap-20 mt-12">
          {stats.map((stat) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="text-main font-primary text-8xl tabular-nums">
                {stat.number}
              </div>
              <p className="text-accentMain font-secondary text-sm font-normal">
                {stat.title}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientLogosSection;
