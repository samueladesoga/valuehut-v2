"use client";

import React, { useState, useEffect, useRef } from "react";
import { ButtonLink } from "@/components/Button/Button";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { StaticImageData } from "next/image";
import { usePathname } from "next/navigation";
import { useSolidNavbar } from "./SolidNavbar";

interface NavbarProps {
  logoX: StaticImageData;
  logoY: StaticImageData;
  menu: StaticImageData;
  navLinks?: Array<{
    badge?: string;
    label: string;
    href: string;
    subLinks?: Array<{ label: string; href: string }>;
  }>;
  isVariation2?: boolean;
}

// currentColor keeps the ring visible on both the dark hero and the white bar.
const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const CALENDLY_URL = "https://calendly.com/samueladesoga/valuehut-consulting";

const Navbar = ({ logoX, logoY, menu, navLinks = [] }: NavbarProps) => {
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const closeMenuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    // Switch to the solid navbar as soon as the page scrolls. Heroes vary in
    // height, so waiting for a fixed distance left white text over white
    // content on pages with a short hero.
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDropdown = (index: number) => {
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);
  };

  const closeDropdown = () => setOpenDropdownIndex(null);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Escape closes any open dropdown and puts focus back on its trigger.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || isMobileMenuOpen) return;
      if (dropdownRef.current?.contains(document.activeElement)) {
        dropdownRef.current.querySelector<HTMLButtonElement>("button")?.focus();
      }
      setOpenDropdownIndex(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  // While the mobile menu is open: focus its close button, keep Tab inside it,
  // close on Escape, stop the page scrolling behind it, and hand focus back to
  // the menu button when it closes.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const toggle = menuButtonRef.current;
    closeMenuButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        return;
      }
      if (e.key !== "Tab" || !mobileMenuRef.current) return;
      const items = Array.from(
        mobileMenuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      toggle?.focus();
    };
  }, [isMobileMenuOpen]);

  const pathname = usePathname();
  const forceSolid = useSolidNavbar();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const isWhiteBackgroundRoutes = ["/about-us", "/faqs", "/blog", "/checkout/"];

  const isDynamicWhiteBackgroundRoute =
    (pathname.startsWith("/academy/") && pathname.includes("/details/")) ||
    pathname.startsWith("/checkout/");

  const isWhiteHero = pathname.startsWith("/blog/");

  const isNavbarWhite =
    isMobileMenuOpen ||
    forceSolid ||
    isWhiteBackgroundRoutes.includes(pathname) ||
    isDynamicWhiteBackgroundRoute ||
    (isClient && scrolled) ||
    isWhiteHero;

  const logo = isNavbarWhite ? logoY : logoX;

  const navbarStyle = isNavbarWhite
    ? "bg-white text-black shadow-md"
    : "bg-[#707070]/10 backdrop-blur-3xl text-white";

  return (
    <div className={`fixed w-full md:pt-3 z-50`}>
      <nav
        className={`container py-4 ${navbarStyle} md:rounded-xl overflow-visible`}
      >
        <div className="relative z-10 flex items-center justify-between w-full px-6 mx-auto">
          <Link href="/" className={`flex items-center space-x-2 ${focusRing}`}>
            <Image src={logo} alt="ValueHut Consulting home" width={118} height={31} style={{ height: "auto" }} />
          </Link>

          <div className="hidden lg:flex items-center space-x-8 text-xs">
            {navLinks.map((link, index) =>
              link.subLinks ? (
                <div
                  key={index}
                  className="relative"
                  ref={openDropdownIndex === index ? dropdownRef : null}
                >
                  <button
                    type="button"
                    onClick={() => toggleDropdown(index)}
                    aria-expanded={openDropdownIndex === index}
                    aria-controls={`nav-dropdown-${index}`}
                    className={`flex items-center underline-offset-8 decoration-2 hover:underline ${focusRing}`}
                  >
                    {link.label}
                    <ChevronDown aria-hidden="true" className="h-4 w-4 ml-1" />
                  </button>
                  {openDropdownIndex === index && (
                    <div
                      id={`nav-dropdown-${index}`}
                      className="absolute left-0 mt-2 w-40 bg-white text-gray-800 rounded-md shadow-lg"
                    >
                      {link.subLinks.map((subLink, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subLink.href}
                          className="block px-4 py-2 hover:bg-gray-200 focus-visible:bg-gray-200 focus-visible:outline-none"
                          onClick={closeDropdown}
                        >
                          {subLink.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={index}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`relative flex items-center underline-offset-8 decoration-2 hover:underline ${focusRing} ${
                    isActive(link.href) ? "font-semibold underline" : ""
                  }`}
                >
                  {link.label}

                  {link?.badge && (
                    <span
                      className={`ml-1 flex items-center justify-center px-1 text-[10px] font-semibold rounded-full ${
                        isNavbarWhite
                          ? "bg-[#E6E4F3] text-main"
                          : "bg-white text-main"
                      } min-w-[30px] h-[15px]`}
                    >
                      {link.badge}
                    </span>
                  )}
                </Link>
              )
            )}
          </div>

          <ButtonLink
            href={CALENDLY_URL}
            external
            bgColor="bg-fill-brand-secondary"
            className="py-2 px-5 text-xs font-medium text-main hidden lg:flex"
          >
            Book a free call
          </ButtonLink>

          <button
            ref={menuButtonRef}
            type="button"
            className={`lg:hidden flex items-center ${focusRing} ${
              isNavbarWhite ? "text-main" : "text-accentmain"
            }`}
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <span className="flex justify-center gap-[6px] items-center">
                <span
                  aria-hidden="true"
                  className={`text-[12px] leading-[22px] font-bold font-secondary uppercase ${
                    isNavbarWhite ? "text-main" : "text-accentmain"
                  }`}
                >
                  menu
                </span>
                <X
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 ${
                    isNavbarWhite ? "text-main" : "text-accentmain"
                  }`}
                />
              </span>
            ) : (
              <span className="flex justify-center gap-[6px] items-center">
                <span
                  aria-hidden="true"
                  className={`text-[12px] leading-[22px] font-bold font-secondary uppercase ${
                    isNavbarWhite ? "text-main" : "text-accentmain"
                  }`}
                >
                  menu
                </span>
                <Image
                  src={menu}
                  alt=""
                  width={200}
                  height={200}
                  className={`h-auto w-auto ${
                    isNavbarWhite ? "filter invert" : ""
                  }`}
                />
              </span>
            )}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              ref={mobileMenuRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="fixed inset-0 bg-white z-50 flex flex-col px-6 py-8 overflow-y-auto overscroll-contain"
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between border-b pb-4">
                <Image src={logo} alt="ValueHut Consulting" width={118} height={31} />
                <button
                  ref={closeMenuButtonRef}
                  type="button"
                  onClick={toggleMobileMenu}
                  aria-label="Close menu"
                  className={`text-black ${focusRing}`}
                >
                  <X aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>

              <ul className="flex flex-col mt-6 space-y-6">
                {navLinks.map((link, index) =>
                  link.subLinks ? (
                    <li key={index}>
                      <button
                        type="button"
                        onClick={() => toggleDropdown(index)}
                        aria-expanded={openDropdownIndex === index}
                        aria-controls={`mobile-nav-dropdown-${index}`}
                        className={`flex items-center justify-between w-full text-black ${focusRing}`}
                      >
                        {link.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 ml-2 transition-transform ${
                            openDropdownIndex === index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openDropdownIndex === index && (
                          <motion.ul
                            id={`mobile-nav-dropdown-${index}`}
                            className="mt-2 space-y-2 pl-4"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            {link.subLinks.map((subLink, subIndex) => (
                              <li key={subIndex}>
                                <Link
                                  href={subLink.href}
                                  className={`block hover:text-gray-700 ${focusRing}`}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {subLink.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={index}>
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={`block underline-offset-4 decoration-2 hover:underline ${focusRing} ${isActive(link.href) ? "font-semibold" : ""}`}
                        onClick={toggleMobileMenu}
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                )}
                <li>
                  <ButtonLink
                    href={CALENDLY_URL}
                    external
                    rounded="lg"
                    bgColor="bg-fill-brand-secondary"
                    className="w-full py-2 text-xs font-medium text-main"
                  >
                    Book a free call
                  </ButtonLink>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
};

export default Navbar;
