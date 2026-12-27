"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import CourseCard from "@/components/CourseCard/CourseCard";

interface CourseFilterProps {
  courses: any[];
}

const CourseFilter: React.FC<CourseFilterProps> = ({ courses }) => {
  const searchParams = useSearchParams();

  // The URL is the single source of truth for the filter.
  const filter = searchParams.get("filter") || "all";
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Close on Escape (returning focus to the trigger) or on a click outside.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current?.focus();
    };
    const onPointer = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [isOpen]);

  const options = [
    { value: "all", label: "All" },
    { value: "agile leadership", label: "Agile Leadership" },
    { value: "product management", label: "Product Management" },
    { value: "scrum", label: "Scrum" },
  ];

  const filteredCourses =
    filter === "all"
      ? courses
      : courses.filter(
          (course) => course.level.toLowerCase() === filter.toLowerCase(),
        );

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleFilterChange = (option: { value: string }) => {
    setIsOpen(false);
    triggerRef.current?.focus();

    const params = new URLSearchParams(searchParams.toString());
    if (option.value === "all") {
      params.delete("filter");
    } else {
      params.set("filter", option.value);
    }

    // Next.js keeps useSearchParams in step with pushState, so the list updates
    // straight away without a round trip to the server, and Back still works.
    const query = params.toString();
    window.history.pushState(
      null,
      "",
      query ? `/academy?${query}` : "/academy",
    );
  };

  return (
    <div className="container bg-white lg:bg-inherit px-4 xl:px-0">
      <div
        ref={wrapperRef}
        className="relative inline-block text-left bg-white lg:bg-inherit"
      >
        <button
          ref={triggerRef}
          type="button"
          onClick={toggleDropdown}
          aria-expanded={isOpen}
          aria-controls="course-filter-options"
          className="flex items-center px-4 py-2 border rounded-full shadow-sm text-gray-700 border-gray-300 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D] hover:bg-gray-100"
        >
          <span className="mr-1 font-medium">
            Filter by:{" "}
            <span className="text-gray-900">
              {options.find((opt) => opt.value === filter)?.label}
            </span>
          </span>
          <svg
            aria-hidden="true"
            className={`w-4 h-4 transform transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {isOpen && (
          <ul
            id="course-filter-options"
            aria-label="Filter courses"
            className="absolute z-10 mt-2 w-48 py-1 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5"
          >
            {options.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => handleFilterChange(option)}
                  aria-pressed={filter === option.value}
                  className={`block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus-visible:bg-gray-100 focus-visible:outline-none ${
                    filter === option.value ? "font-bold" : ""
                  }`}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"} shown
      </p>

      <div className="container pt-[1px] lg:pt-5">
        <div className="flex flex-col gap-[2px]">
          {filteredCourses.map((course: any) => (
            <div key={course.id ?? course.slug}>
              <CourseCard
                title={course.title}
                description={course.description}
                level={course.level}
                duration={course.duration}
                dates={course.firstUnfilledClassDate}
                rating={course.rating}
                reviews={course.reviews}
                logo={course.logo}
                id={course.id}
                slug={course.slug || ""}
              />
            </div>
          ))}
          {filteredCourses.length === 0 && (
            <p role="status" className="text-center col-span-full text-gray-500">
              No courses found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseFilter;
