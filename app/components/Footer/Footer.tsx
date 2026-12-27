import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ButtonLink } from "@/components/Button/Button";

const linkClass =
  "text-accentsecondary text-sm font-normal font-secondary hover:underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#032432]";

// Server component: the year is worked out on the server, so it can't differ
// between the server and browser render.
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-fill-neutral-strong">
      <div className="container pb-8 pt-16 px-4 xl:px-0 sm:pt-24 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <Image
              src="/images/footerImg.png"
              alt="ValueHut Consulting"
              width={70}
              height={70}
            />
            <p className="text-balance text-accentmain text-sm font-normal font-secondary">
              ValueHut Consulting is an Agile Management Consultancy helping organisations discover better ways of working to deliver exceptional products and services.
            </p>
          </div>
          <div className="mt-16 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-4 md:gap-8">
              <div>
                <h3 className="font-primary text-accentmain font-medium text-2xl">
                  Services
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link
                      href="/consulting"
                      className={linkClass}
                    >
                      Consulting
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/academy"
                      className={linkClass}
                    >
                      Academy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/talent-matching"
                      className={linkClass}
                    >
                      Talent matching
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="font-primary text-accentmain font-medium text-2xl">
                  Company
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link href="/about-us" className={linkClass}>
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/scrum-day-nigeria" className={linkClass}>
                      Scrum Day Nigeria
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className={linkClass}>
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/faqs" className={linkClass}>
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact-us" className={linkClass}>
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="font-primary text-accentmain font-medium text-2xl">
                  Social
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://linkedin.com/company/valuehut-limited"
                      className={linkClass}
                    >
                      LinkedIn
                    </Link>
                  </li>
                  <li>
                    <Link
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.scrum.org/valuehut-consulting-limited"
                      className={linkClass}
                    >
                      ValueHut on Scrum.Org
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="font-primary text-accentmain font-medium text-2xl">
                  Contact
                </h3>
                <ul
                  role="list"
                  className="mt-6 space-y-4 text-accentsecondary text-sm font-normal font-secondary"
                >
                  <li>
                    <p className="text-accentsecondary text-sm font-normal font-secondary">
                      UK office:
                    </p>
                    <p>
                      Email:{" "}
                      <a href="mailto:info@valuehut.co" className={linkClass}>
                        info@valuehut.co
                      </a>
                    </p>
                  </li>
                  <li>
                    <p className="text-accentsecondary text-sm font-normal font-secondary">
                      Nigeria office:
                    </p>
                    <p>
                      Email:{" "}
                      <a href="mailto:info@valuehut.co" className={linkClass}>
                        info@valuehut.co
                      </a>
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-8 sm:mt-10">
          <div className="flex  flex-wrap justify-between item-center ">
            <div className=" flex flex-col  w-full sm:w-auto justify-center">
              <h2 className="text-[70px] sm:text-[150px]  w-full flex justify-center  leading-[91px] sm:leading-[195px] font-primary text-[#EFF1CB] tracking-[2px] font-medium">
                ValueHut
              </h2>
              <p className="font-secondary font-bold text-lg mt-[-15px] sm:mt-[-30px] w-full sm:w-auto flex justify-center sm:justify-end tracking-widest uppercase text-[#EFF1CB]">
                Consulting
              </p>
            </div>
            <div className="flex justify-center  items-center w-full mt-8 md:mt-0 sm:w-auto  ">
              <ButtonLink
                href="/contact-us"
                rounded="full"
                size="small"
                bgColor="bg-fill-brand-secondary"
                className=" text-main px-6 py-3"
              >
                Let&apos;s get in touch
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-8 sm:mt-20 lg:mt-24  w-full flex justify-center md:justify-between ">
          <div className="flex flex-col-reverse sm:flex-row w-full justify-between text-sm  font-secondary text-accentmain font-medium">
            <p className="text-sm font-secondary text-accentmain mt-4  sm:mt-0 w-full  text-center md:text-start justify-center  font-medium">
              © 2014–{currentYear} ValueHut Consulting Limited. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
