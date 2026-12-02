"use client";
import React from "react";
import { coCreatingData, IServicesSection } from "@/data/Home/Services";
import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";

interface ServicesSectionProps {
  data?: IServicesSection;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({
  data = coCreatingData,
}) => {
  const { title, subtitle } = data;

  return (
    <section className="container pt-6 pb-6 sm:pt-8 sm:pb-16 px-6 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start mb-16">
        <div>
          <h2 className="text-7xl font-primary text-main text-center font-medium md:text-left leading-[61.1px] sm:text-9xl">
            {title}
          </h2>
        </div>
        <div>
          <p className="font-secondary text-2xl font-normal text-center md:text-left">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
        <motion.div
          className="col-span-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0,
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <ServiceCard
            title="Consulting"
            description="Transform how your organisation delivers. Our consultants work alongside your leaders and teams to deliver strategic initiatives, building your people's capability as they go."
            bgColor="bg-[#02374B]"
            href="/consulting"
            buttonText="See consulting services"
          />
        </motion.div>

        <motion.div
          className="col-span-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.05,
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <ServiceCard
            title="Academy"
            description="Train your teams. Scrum, product management and agile leadership courses, taught by consultants who use these practices with clients."
            bgColor="bg-[#05668D]"
            href="/academy"
            buttonText="See upcoming courses"
          />
        </motion.div>

        <motion.div
          className="col-span-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.1,
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <ServiceCard
            title="Talent Matching"
            description="Hire a Scrum Master, Product Owner or Delivery Lead. Every candidate is screened by practising Agile consultants."
            bgColor="bg-[#A97240]"
            href="/talent-matching"
            buttonText="Find talent"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
