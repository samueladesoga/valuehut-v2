"use client";

import Image from "next/image";
import React from "react";
import { ButtonLink } from "@/components/Button/Button";
import { ICourseCard } from "@/data/Academy/AllTrainings";
import Link from "next/link";

const CourseCard = ({
  logo,
  title,
  description,
  level,
  duration,
  dates,
  rating,
  reviews,
  slug,
}: ICourseCard) => {
  const href = `/academy/${slug}`;
  const stars = parseInt(String(rating)) || 0;

  return (
    <section className="bg-white py-8 first:rounded-t-[20px] last:rounded-b-[20px] px-4 lg:px-6">
      <div className="flex flex-col lg:flex-row justify-between gap-3">
        <div className="flex flex-col lg:flex-row gap-2 lg:gap-6">
          <div className="w-20 h-20 bg-gray-100 flex items-center justify-center rounded-full">
            <Image src={logo} width={80} height={80} alt="" />
          </div>
          <div className="max-w-[508px] flex flex-col">
            <Link
              href={href}
              className="text-2xl font-medium font-primary text-black pt-1 text-pretty hover:underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D]"
            >
              {title}
            </Link>
            <p className="text-sm font-normal font-secondary text-body line-clamp-3 break-words">
              {description}
            </p>
            <div className="flex gap-4 pt-6">
              <ButtonLink
                href={href}
                bgColor="bg-fill-brand-secondary"
                size="medium"
                rounded="full"
                className="mt-5 text-start"
                aria-label={`View classes for ${title}`}
              >
                View Classes
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[195px] flex flex-col items-start gap-3">
          {level && (
            <div className="flex gap-2">
              <Image
                src={"/icons/layers.svg"}
                width={24}
                height={24}
                alt=""
              />
              {level}
            </div>
          )}
          {duration && (
            <div className="flex gap-2">
              <Image
                src={"/icons/clock.svg"}
                width={24}
                height={24}
                alt=""
              />
              {duration} hours
            </div>
          )}
          {dates && (
            <div className="flex gap-2">
              <Image
                src={"/icons/calendar.svg"}
                width={24}
                height={24}
                alt=""
              />
              {dates}
            </div>
          )}

          {reviews && (
            <div className="flex justify-between gap-3">
              <div
                className="flex gap-1"
                role="img"
                aria-label={`Rated ${stars} out of 5`}
              >
                {Array.from(
                  { length: stars },
                  (_, index) => (
                    <Image
                      key={index}
                      src={"/Assets/rating.svg"}
                      alt=""
                      width={24}
                      height={24}
                    />
                  )
                )}
              </div>
              <span>({reviews} reviews)</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CourseCard;
