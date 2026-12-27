"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Button, { ButtonLink } from "@/components/Button/Button";
import { IUpcomingClassesData } from "@/data/Academy/UpcomingClasses";
import RegisterModal from "@/components/DetailsPage/RegisterModal/RegisterModal";
import { getDisplayDate } from "@/utils/ConvertDate";

function Group({
  startDate,
  endDate,
  timeZone,
  time,
  type,
  filled,
  classSysId,
  courseId,
  course,
}: IUpcomingClassesData) {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const pathname = usePathname();
  // Worked out on every render so "Book Now" always shows the class date
  // (it used to be set only after clicking "View Details", so the modal was blank).
  const combinedDate = getDisplayDate(startDate, endDate, timeZone);

  const handleModalToggle = () => {
    setIsModalOpen((prev) => !prev);
  };

  // On a details page, swap the class id; on the course page, add the details path.
  const detailsHref = pathname.includes("/details/")
    ? `${pathname.split("/details/")[0]}/details/${classSysId}`
    : `${pathname}/details/${classSysId}`;

  return (
    <div className="flex flex-col items-start gap-6 bg-white w-full p-6 rounded-xl">
      <div>
        <h4 className="text-sm font-normal font-secondary text-secondary">
          Date
        </h4>
        <span className="text-xl font-semibold font-secondary text-main">
          {combinedDate}
        </span>
      </div>

      <div>
        <h4 className="text-sm font-normal font-secondary text-secondary">
          Time
        </h4>
        <span className="text-xl font-semibold font-secondary text-main">
          {time} {timeZone}
        </span>
      </div>

      <div>
        <h4 className="text-sm font-normal font-secondary text-secondary">
          Delivery Mode
        </h4>
        <span className="text-xl font-semibold font-secondary text-main">
          {type}
        </span>
      </div>

      <div className="w-full flex gap-5 items-center">
        {!filled ? (
          <>
            <ButtonLink
              href={detailsHref}
              size="small"
              rounded="full"
              bgColor="bg-fill-brand-secondary"
            >
              View Details
            </ButtonLink>
            <Button
              size="small"
              rounded="full"
              border
              onClick={handleModalToggle}
            >
              Book Now
            </Button>
          </>
        ) : (
          <p className="w-full py-2 px-5 rounded-full bg-[#BEBEBE] font-secondary font-normal text-xs text-main text-center">
            Fully Booked
          </p>
        )}
      </div>
      {isModalOpen && (
        <RegisterModal
          date={combinedDate}
          title={course.title}
          onClose={handleModalToggle}
          logo={course.logo}
          courseId={courseId}
          classSysId={classSysId as unknown as string}
          course={course}
        />
      )}
    </div>
  );
}

export default Group;
