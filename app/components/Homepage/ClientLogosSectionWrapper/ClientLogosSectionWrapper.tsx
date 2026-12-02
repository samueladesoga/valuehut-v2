import React from "react";
import ClientLogosSection from "@/components/Homepage/ClientLogosSection/ClientLogosSection";
import { getClientLogos } from "@/lib/api";
import type { ProofStat } from "@/data/shared/proofStats";

const ClientLogosSectionWrapper = async ({
  stats,
}: {
  stats?: ProofStat[];
}) => {
  const { logos } = await getClientLogos();
  return <ClientLogosSection logos={logos} stats={stats} />;
};

export default ClientLogosSectionWrapper;
