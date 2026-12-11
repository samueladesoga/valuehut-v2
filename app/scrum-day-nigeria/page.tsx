import React from "react";
import type { Metadata } from "next";
import HeroComponent from "@/components/HeroComponent/HeroComponent";
import JsonLd from "@/components/JsonLd/JsonLd";
import WhyWeStarted from "@/components/ScrumDayPage/WhyWeStarted";
import ImpactStats from "@/components/ScrumDayPage/ImpactStats";
import StageAndTopics from "@/components/ScrumDayPage/StageAndTopics";
import Editions from "@/components/ScrumDayPage/Editions";
import Talks from "@/components/ScrumDayPage/Talks";
import ClosingCta from "@/components/ScrumDayPage/ClosingCta";
import { SCRUM_DAY_SITE, heroData } from "@/data/ScrumDay/scrumDay";
import { absoluteUrl, organizationRef } from "@/lib/seo";

const title = "Scrum Day Nigeria | Our Community Work";
const description =
  "ValueHut Consulting convenes Scrum Day Nigeria, a yearly practitioner-led conference in Lagos. See its impact, past editions and talks from the 2026 edition.";
const ogImage = "/images/scrum-day/og-scrum-day.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.valuehut.co/scrum-day-nigeria",
  },
  openGraph: {
    title: `${title} | ValueHut Consulting`,
    description,
    url: "https://www.valuehut.co/scrum-day-nigeria",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Panel session at Scrum Day Nigeria 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ValueHut Consulting`,
    description,
    images: [ogImage],
  },
};

// The next edition, so search engines can show it as an event. Its official
// page is scrumday.ng.
const nextEditionSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Scrum Day Nigeria 2027: Flow and Value in the Agentic Enterprise",
  startDate: "2027-04-15",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: "Lagos Oriental Hotel",
    address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  },
  image: [absoluteUrl(ogImage)],
  organizer: organizationRef,
  url: SCRUM_DAY_SITE,
};

export default function ScrumDayNigeriaPage() {
  return (
    <div className="bg-[#f5f5f5]">
      <JsonLd data={nextEditionSchema} />
      <HeroComponent
        pill={heroData.pill}
        title={heroData.title}
        subtitle={heroData.subtitle}
        backgroundImage={heroData.backgroundImage}
        buttonText={heroData.buttonText}
        buttonLink={heroData.buttonLink}
        heightClass="min-h-[720px] sm:h-[760px]"
      />
      <WhyWeStarted />
      <ImpactStats />
      <StageAndTopics />
      <Editions />
      <Talks />
      <ClosingCta />
    </div>
  );
}
