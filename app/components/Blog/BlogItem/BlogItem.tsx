"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface BlogItemProps {
  image: string;
  title: string;
  date?: string;
  tag?: string;
  slug: string;
}

const BlogItem: React.FC<BlogItemProps> = ({
  image,
  title,
  date,
  tag,
  slug,
}) => {
  return (
    <div className="blog-item flex items-center sm:items-stretch gap-3 rounded-2xl bg-white shadow-md overflow-hidden p-2 sm:p-0">
      <div className="relative w-[32%] max-w-[136px] aspect-[136/95] sm:w-[136px] sm:max-w-none sm:aspect-auto sm:min-h-[95px] flex-shrink-0 overflow-hidden rounded-md sm:rounded-none">
        <Image
          src={image}
          alt="blog"
          fill
          sizes="(min-width: 640px) 136px, 32vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col gap-1 py-1 sm:p-2 sm:pr-3 min-w-0 flex-1">
        <Link
          className="text-main font-secondary font-medium sm:text-[16px] text-[14px] leading-[18px] sm:leading-[24px] line-clamp-2"
          href={`/blog/${slug}`}
        >
          {title}
        </Link>
        <p className="font-normal text-secondary font-secondary text-[12px] leading-[18px] sm:mt-auto">
          {date} - {tag}
        </p>
      </div>
    </div>
  );
};

export default BlogItem;
