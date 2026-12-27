"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import PlusIcon from "@/icons/plus.svg";
import CircleMinusIcon from "@/icons/remove-circle.svg";
import Mail from "@/icons/mail.svg";
import Mentor from "@/icons/mentor.svg";
import { ButtonLink } from "@/components/Button/Button";
import Link from "next/link";

interface FAQItem {
  category: string;
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: FAQItem[];
  /** Use "h1" only when the FAQ is the page's main content (the /faqs page). */
  headingLevel?: "h1" | "h2";
}

// Match nested routes too, so course pages (/academy/...) open on the Academy questions.
const categoryForPath = (pathname: string) =>
  pathname.startsWith("/academy")
    ? "Academy"
    : pathname.startsWith("/talent-matching")
      ? "Talent Matching"
      : "ValueHut";

const FAQ: React.FC<FAQProps> = ({ faqs, headingLevel = "h2" }) => {
  const Heading = headingLevel;
  // Keyed by question, not list position, so switching category can't open a
  // different question that happens to sit at the same index.
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const categories = Array.from(new Set(faqs.map((faq) => faq.category)));

  const pathname = usePathname();
  // A category the visitor picked, remembered only for the page they picked it on.
  const [picked, setPicked] = useState<{
    pathname: string;
    category: string;
  } | null>(null);
  const activeCategory =
    picked && picked.pathname === pathname
      ? picked.category
      : categoryForPath(pathname);
  const setActiveCategory = (category: string) =>
    setPicked({ pathname, category });

  const toggleFAQ = (question: string): void => {
    setOpenQuestion((current) => (current === question ? null : question));
  };

  return (
    <div className="bg-[#f5f5f5] sm:bg-white container rounded-3xl py-6 px-4 xl:px-6 sm:p-16 ">
      <div className="flex justify-evenly flex-col lg:flex-row gap-8 lg:gap-24 items-center lg:items-start">
        <div className="lg:w-1/2 flex flex-col justify-between h-auto lg:h-[689px] ">
          <div className="flex flex-col items-center lg:items-start justify-start gap-6">
            <Heading className="text-7xl sm:text-9xl font-normal tracking-tight text-center lg:text-left text-[#141834] font-primary">
              Frequently asked questions
            </Heading>
            <p className="hidden md:flex text-xl font-medium font-secondary">
              You got more to ask?
            </p>

            <ButtonLink
              href="/contact-us"
              rounded="full"
              size="small"
              bgColor="bg-fill-brand-secondary"
              className=" text-main px-6 py-3 hidden sm:flex"
            >
              Let&apos;s connect
            </ButtonLink>
          </div>
          <div className="hidden lg:flex justify-between">
            <div className="flex gap-2 justify-start items-start">
              <Image src={Mail} alt="" width={32} height={32} />
              <div>
                <h2 className="text-lg font-medium font-secondary text-[#161A1D]">
                  Email contact
                </h2>
                <p className="text-sm text-main font-secondary ">
                  <a href="mailto:info@valuehut.co" className="hover:underline underline-offset-4">
                    info@valuehut.co
                  </a>
                </p>
              </div>
            </div>
            <div className="flex gap-2 justify-start items-start">
              <Image src={Mentor} alt="" width={32} height={32} />
              <div>
                <h2 className="text-lg font-medium font-secondary text-[#161A1D]">
                  Book a consultation
                </h2>
                <p className="text-sm text-main font-secondary">
                  <Link
                    href={
                      "https://calendly.com/samueladesoga/valuehut-consulting"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    Open Calendly
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 flex flex-col items-start justify-center gap-8">
          <div className="flex gap-3 items-center px-4 sm:px-0 mb-4 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1 rounded-full text-sm font-medium font-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D] focus-visible:ring-offset-2 ${
                  activeCategory === category
                    ? "bg-fill-neutral-strong text-white"
                    : "bg-[#03243212] text-main"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <dl className="flex flex-col gap-[14px]">
            {faqs
              .filter((faq) => faq.category === activeCategory)
              .map((faq, index) => {
                const isOpen = openQuestion === faq.question;
                const answerId = `faq-answer-${index}`;
                return (
                <div
                  key={faq.question}
                  className={`max-w-[576px] p-6 rounded-xl transition-[background-color,border-color] duration-500 ease-in-out  ${
                    isOpen
                      ? "bg-white border-[#3167B0] border"
                      : "sm:bg-[#F5F5F5] border border-transparent"
                  }`}
                >
                  <dt>
                    <button
                      type="button"
                      onClick={() => toggleFAQ(faq.question)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="group flex w-full items-start justify-between text-left rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D] focus-visible:ring-offset-4"
                    >
                      <span className="text-base sm:text-xl font-secondary w-[90%] text-main font-semibold">
                        {faq.question}
                      </span>
                      <span className="flex items-center" aria-hidden="true">
                        {isOpen ? (
                          <Image
                            src={CircleMinusIcon}
                            width={24}
                            height={24}
                            alt=""
                          />
                        ) : (
                          <Image
                            src={PlusIcon}
                            width={24}
                            height={24}
                            alt=""
                          />
                        )}
                      </span>
                    </button>
                  </dt>

                  {/* Collapsed answers are inert so screen readers and Tab skip them. */}
                  <dd
                    id={answerId}
                    inert={!isOpen}
                    className={`mt-2 pr-18 transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden ${
                      isOpen
                        ? "max-h-[1000px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-sm p-0 text-main font-normal font-secondary">
                      {faq.answer}
                    </p>
                  </dd>
                </div>
                );
              })}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
