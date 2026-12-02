import { scrumOrgRating } from "@/data/shared/scrumOrgRating";

export interface HeroSectionProps {
  title: string;
  /** Trailing words of the title kept together on one line from md up. */
  titleEnd?: string;
  subtitle: string;
  buttonText?: string;
  buttonLink?: string;
  showRating?: boolean;
  ratingText?: string;
  ratingDetails?: string;
  ratingLink?: string;
  backgroundImage: string;
}

export const heroData: HeroSectionProps = {
  title: "High-Performing Teams Delivering",
  titleEnd: "Exceptional Outcomes.",
  subtitle:
    "We partner with organisations to embed Agile and modern ways of working that help teams deliver faster, lead with confidence, and build products people actually want.",
  buttonText: "Book a free call",
  buttonLink: "https://calendly.com/samueladesoga/valuehut-consulting",
  showRating: true,
  ...scrumOrgRating,
  backgroundImage: "/images/hero.png",
};
