"use client";

import React, { useEffect, useRef } from "react";
import { ChevronRight } from "lucide-react";

interface ConsultancyServiceItemProps {
  title: string;
  description: string;
  points: string[];
  backgroundColor: string;
  isOpen: boolean;
  onToggle: () => void;
}

const ConsultancyServiceItem: React.FC<ConsultancyServiceItemProps> = ({
  title,
  description,
  points,
  backgroundColor,
  isOpen,
  onToggle,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const clicked = useRef(false);

  // After a click, once the previous item has closed and this one has
  // rendered its content, bring the whole item into view if it isn't already.
  useEffect(() => {
    if (!clicked.current || !isOpen) return;
    clicked.current = false;
    const frame = requestAnimationFrame(() => {
      const item = itemRef.current;
      if (!item) return;
      const top = item.getBoundingClientRect().top;
      const navOffset = parseFloat(getComputedStyle(item).scrollMarginTop) || 0;
      // The content grows over the open transition, so use its full height.
      const growth =
        (contentRef.current?.scrollHeight ?? 0) -
        (contentRef.current?.clientHeight ?? 0);
      const bottom = item.getBoundingClientRect().bottom + growth;
      if (top < navOffset || bottom > window.innerHeight) {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        item.scrollIntoView({
          block: "start",
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  const handleClick = () => {
    clicked.current = true;
    onToggle();
  };

  return (
    <div
      ref={itemRef}
      className={`transition-colors rounded-t-[20px]  p-4  last:rounded-b-[20px] scroll-mt-28 ${backgroundColor}`}
    >
      {/* Heading wraps the button: a heading can't sit inside a button. */}
      <h3 className="text-xl sm:text-2xl font-secondary font-semibold ">
        <button
          type="button"
          onClick={handleClick}
          aria-expanded={isOpen}
          className="w-full text-left p-4 sm:p-6 flex justify-between items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D]"
        >
          {title}
        </button>
      </h3>

      <div
        className={`grid transition-[grid-template-rows] duration-700 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div ref={contentRef} className="min-h-0 overflow-hidden">
          {isOpen && (
            <div className="px-4 sm:px-6 pb-4 sm:pb-6">
              <p className="text-sm sm:text-base font-secondary mb-4">
                {description}
              </p>
              <div className="mt-4">
                <h4 className="text-sm sm:text-base font-semibold mb-2 font-secondary">
                  Our consultants will assist you with:
                </h4>
                <ul className="space-y-2">
                  {points.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-xs sm:text-sm leading-5 font-secondary"
                    >
                      <ChevronRight
                        aria-hidden="true"
                        className="w-4 h-4 mt-0.5 flex-shrink-0"
                      />
                      <span className="min-w-0">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsultancyServiceItem;
