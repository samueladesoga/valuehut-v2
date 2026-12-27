"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/Button/Button";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import SectionPara from "@/components/SectionPara/SectionPara";
import { useEffect, useRef, useState } from "react";
import less from "@/less.svg";
import greater from "@/greater.svg";
import Link from "next/link";

interface Article {
  category: string;
  cover: {
    url: string;
  };
  date: string;
  showInHomePage?: boolean;
  tag: string;
  title: string;
  description: string;
  image: string;
  slug: string;
}

interface ArticlesSectionProps {
  title?: string;
  description?: string;
  articles: Article[];
}

export default function ArticlesSection({
  title,
  description,
  articles,
}: ArticlesSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? articles.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === articles.length - 1 ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const width = container.clientWidth;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      container.scrollTo({
        left: currentIndex * width,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  }, [currentIndex]);
  return (
    <section className="container py-10  px-6 lg:px-0">
      <div className="flex flex-row justify-start items-center  mb-2">
        <div className="">
          <SectionTitle
            title={title}
            className="fontSize-9xl flex items-start justify-start"
          />
          <SectionPara para={description} className="mb-6" />
        </div>
      </div>
      <div className="flex flex-col-reverse md:flex-col">
        <div className="flex justify-end w-full mt-[10px] md:mt-[-85px] ">
          <ButtonLink
            href="/blog"
            bgColor="bg-fill-brand-secondary"
            rounded="full"
            size="medium"
            aria-label="View all articles"
          >
            View All
          </ButtonLink>
        </div>

        <div className="relative">
          <div
            className="flex overflow-hidden md:mt-10"
            ref={containerRef}
            style={{ scrollSnapType: "x mandatory" }}
          >
            {articles.map((article) => (
              <div
                key={article.slug}
                className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 px-2"
                style={{ scrollSnapAlign: "start" }}
              >
                <div className="border border-gray-300 rounded-lg bg-white">
                  <Image
                    src={article.image}
                    alt=""
                    width={440}
                    height={241}
                    className="w-full h-[241px] object-cover bg-no-repeat rounded-t-md mb-4"
                  />
                  <div className="p-6">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="cursor-pointer text-lg font-primary line-clamp-1 max-w-96 font-semibold mb-2 hover:underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D]"
                    >
                      {article.title}
                    </Link>
                    <p className="text-sm text-body mb-4 line-clamp-3 break-words">
                      {article.description}
                    </p>
                    <div>
                      <p className="text-xs text-secondary font-normal font-secondary">
                        {article.tag}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute  bottom-[-70px] left-3 block md:hidden transform -translate-y-1/2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous article"
              className=" w-8 h-8 bg-white  flex items-center justify-center rounded-full hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D]"
            >
              <Image src={less} alt="" />
            </button>
          </div>
          <div className="absolute  left-14  bottom-[-70px] block md:hidden transform -translate-y-1/2">
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next article"
              className=" w-8 h-8 bg-white  flex items-center justify-center rounded-full hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D]"
            >
              <Image src={greater} alt="" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
