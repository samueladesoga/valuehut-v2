"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import OurPartners from "@/components/FaqPage/OurPartners/OurPartners";
import MeetTheTeam from "@/components/MeetTheTeam/MeetTheTeam";
import SectionPara from "@/components/SectionPara/SectionPara";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import WhoAreWe from "@/components/WhoAreWe/WhoAreWe";
import ClientReviews from "@/components/ClientReviews/ClientReviews";
import WhyChooseUs from "@/components/WhyChooseUs/WhyChooseUs";
import { proofStats } from "@/data/shared/proofStats";
import Link from "next/link";

function AboutUs() {
  return (
    <section className="flex flex-col justify-between items-center gap-24 bg-[#f5f5f5] pt-10 h-auto">
      <div className="max-w-[693px] mx-auto flex flex-col items-center justify-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <SectionTitle title="ValueHut Consulting" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="font-secondary font-normal text-main text-base sm:text-xl text-left px-4 xl:px-0 flex flex-col gap-4">
            <p>
              We are an Agile Management Consultancy. We believe teamwork is the greatest competitive advantage an
              organisation has, so we help organisations build better products and services with happier,
              high-performing teams.
            </p>
            <p>
              We also convene Scrum Day Nigeria, a yearly conference in Lagos where agile practitioners, product
              leaders and business leaders share what is really working in African organisations.{" "}
              <Link href="/scrum-day-nigeria" className="underline underline-offset-2 hover:text-blue-500">
                Read more about Scrum Day Nigeria
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <Image
          src="/images/about-us.png"
          width={1320}
          height={660}
          alt="About Us"
          className="w-[1320px] h-[660px] rounded-[20px] bg-cover bg-no-repeat"
        />
      </motion.div>
      <div className="container sm:pt-5">
        <OurPartners />
      </div>

      <div className="container sm:pt-20">
        <WhoAreWe />
      </div>

      <div className="container sm:pt-28">
        <MeetTheTeam />
      </div>

      <div className="container py-8">
        <WhyChooseUs
          title={"Why choose us?"}
          subtitle={
            "Experienced consultants and practitioners with a track record of transforming organisations and teams."
          }
          stats={[
            proofStats.organisationsTransformed,
            proofStats.consultingProjects,
            proofStats.collectiveExperience,
          ]}
        />
      </div>

      <div className="container sm:py-8">
        <ClientReviews />
      </div>
    </section>
  );
}

export default AboutUs;
