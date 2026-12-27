import React from "react";
import { ButtonLink } from "@/components/Button/Button";

interface ServiceCardProps {
  title: string;
  description: string;
  bgColor: string;
  href: string;
  buttonText: string;
  divRef?: React.RefObject<HTMLDivElement>;
  className?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  bgColor,
  href,
  buttonText,
  divRef,
  className,
}) => {
  return (
    <div
      ref={divRef}
      className={`${bgColor} ${className} p-5 sm:p-8 rounded-[20px] font-primary text-white shadow-md flex flex-col justify-between items-start md:min-h-[320px]`}
    >
      <div>
        <h3 className="text-3xl sm:text-6xl font-semibold mb-2  ">{title}</h3>
        <p className="text-sm mb-6 font-secondary ">{description}</p>
      </div>

      <ButtonLink
        href={href}
        size="medium"
        rounded="full"
        className="bg-transparent border border-white"
      >
        {buttonText}
      </ButtonLink>
    </div>
  );
};

export default ServiceCard;
