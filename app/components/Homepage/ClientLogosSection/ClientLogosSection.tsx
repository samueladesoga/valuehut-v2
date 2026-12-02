"use client";

import React from "react";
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
  return (
    <div className="client-logos-container container flex flex-col justify-center items-center text-center p-6 pt-16 pb-6 sm:pb-8 font-secondary font-medium">
      <div className="flex justify-center">
        <p className="text-[16px] leading-[24px] flex justify-center w-60 font-semibold mb-6">
        We are proud to have worked with these clients.
        </p>
      </div>
      <div className="logos-wrapper-container w-2/4 overflow-hidden">
        <div className="flex gap-8 sm:gap-20 overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex flex-shrink-0 gap-8 sm:gap-20 "
          >
            {logos.map((logo: Logo, index: number) => (
              <div
                key={index}
                className="flex-shrink-0 h-20 w-20 flex justify-center items-center overflow-hidden"
              >
                <Image
                  src={logo.url}
                  alt={`Logo of ${logo.title}`}
                  width={200}
                  height={200}
                  className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-opacity duration-300"
                />
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex flex-shrink-0 gap-8 sm:gap-20"
          >
            {logos.map((logo: Logo, index: number) => (
              <div key={index} className="h-20 w-20">
                <Image
                  src={logo.url}
                  alt={`Logo of ${logo.title}`}
                  width={250}
                  height={200}
                  className="h-20 w-20 grayscale  hover:grayscale-0  transition-opacity duration-300 "
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      {stats.length > 0 && (
        <div className="flex justify-center gap-14 sm:gap-20 mt-12">
          {stats.map((stat) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              viewport={{ once: false, amount: 0.2 }}
            >
              <div className="text-main font-primary text-8xl">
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
