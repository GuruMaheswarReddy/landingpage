"use client";

import React, { useState } from "react";
import Link from "next/link";

/* =========================================================
   SERVICES
========================================================= */

const services = [
  {
    label: "Website Development",
    href: "/website-development/",
  },
  {
    label: "App Development",
    href: "/app-development/",
  },
  {
    label: "Software Development",
    href: "/software-development/",
  },
  {
    label: "Digital Marketing",
    href: "/digital-marketing/",
  },
  {
    label: "Meta Ads",
    href: "/meta-ads/",
  },
  {
    label: "SEO Services",
    href: "/seo/",
  },
];

/* =========================================================
   COMPANY
========================================================= */

const companyLinks = [
  {
    label: "About Company",
    href: "/about-company/",
  },
  {
    label: "Makers Team",
    href: "/makers-team/",
  },
  {
    label: "Careers",
    href: "/careers/",
  },
  {
    label: "Blogs",
    href: "/blogs/",
  },
  {
    label: "Our Portfolio",
    href: "/our-portfolio/",
  },
];

/* =========================================================
   MORE FROM US
========================================================= */

const verticalLinks = [
  {
    label: "ReGain Learning",
    href: "https://regainlearning.com/",
    external: true,
  },
  {
    label: "Hire Tick",
    href: "https://hiretick.in/",
    external: true,
  },
  {
    label: "Intern Certify",
    href: "https://interncertify.com/",
    external: true,
  },
  {
    label: "One Tax Payroll",
    href: "https://onetaxpayroll.com/",
    external: true,
  },
];

/* =========================================================
   SUPPORT
========================================================= */

const supportLinks = [
  {
    label: "Contact Us",
    href: "/contact-us/",
  },
  {
    label: "Get Free Quote",
    href: "/get-quote/",
  },
  {
    label: "Referral Partners",
    href: "/referral-partners/",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy/",
  },
  {
    label: "Terms of Service",
    href: "/terms-of-service/",
  },
];

/* =========================================================
   LOCATIONS
========================================================= */

const locations = [
  {
    name: "Tadepalligudem",
    address:
      "Beside Usha Grand, Tadepalligudem, Andhra Pradesh 534101",
    phone: "+91 7993022654",
  },
  {
    name: "Hyderabad",
    address:
      "Beside Karachi Bakery, LB Nagar, Vanasthalipuram, Hyderabad, Telangana 500074",
    phone: "+91 7013179392",
  },
  {
    name: "Bangalore",
    address:
      "HSR Fly Over, Agara Village, 1st Sector, Koramangala, Bengaluru, Karnataka 560034",
    phone: "+91 8073792434",
  },
];

/* =========================================================
   ARROW ICON
========================================================= */

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/* =========================================================
   FACEBOOK
========================================================= */

function FacebookIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1Z" />
    </svg>
  );
}

/* =========================================================
   LINKEDIN
========================================================= */

function LinkedinIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M6.5 8.5A2.5 2.5 0 1 0 6.5 3a2.5 2.5 0 0 0 0 5.5ZM4 10h5v11H4V10Zm8 0h4.8v1.5h.1c.7-1.2 2.4-2.5 4.9-2.5 5.2 0 6.2 3.4 6.2 7.8V21h-5v-3.7c0-1.8 0-4.1-2.5-4.1s-2.9 1.9-2.9 4V21h-5V10Z" />
    </svg>
  );
}

/* =========================================================
   X ICON
========================================================= */

function XIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    >
      <path d="M5 4l14 16" />
      <path d="M19 4 5 20" />
    </svg>
  );
}

/* =========================================================
   YOUTUBE
========================================================= */

function YoutubeIcon() {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M23 12s0-3.4-.4-5a3 3 0 0 0-2.1-2.1C18.9 4.5 12 4.5 12 4.5s-6.9 0-8.5.4A3 3 0 0 0 1.4 7C1 8.6 1 12 1 12s0 3.4.4 5a3 3 0 0 0 2.1 2.1c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a3 3 0 0 0 2.1-2.1c.4-1.6.4-5 .4-5ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

/* =========================================================
   GLOBE
========================================================= */

function GlobeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.3 2.5 3.4 5.5 3.4 9s-1.1 6.5-3.4 9" />
      <path d="M12 3c-2.3 2.5-3.4 5.5-3.4 9s1.1 6.5 3.4 9" />
    </svg>
  );
}

/* =========================================================
   CHEVRON
========================================================= */

function ChevronDown() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* =========================================================
   BACK TO TOP
========================================================= */

function ArrowUpIcon() {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m7 14 5-5 5 5" />
      <path d="m7 19 5-5 5 5" />
    </svg>
  );
}

/* =========================================================
   FOOTER COLUMN
========================================================= */

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <nav>
      <h3
        className="
          mb-7
          text-[22px]
          md:text-[23px]
          font-medium
          tracking-[-0.025em]
          text-[#344A7C]
        "
      >
        {title}
      </h3>

      <ul className="space-y-[14px]">
        {children}
      </ul>
    </nav>
  );
}

/* =========================================================
   FOOTER LINK
========================================================= */

function FooterLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className = `
    group
    inline-flex
    w-fit
    items-center
    gap-2
    border-b
    border-transparent
    pb-[2px]
    text-[16px]
    md:text-[17px]
    leading-[1.45]
    text-[#465481]
    transition-all
    duration-200
    hover:border-[#465481]
    hover:text-[#273C70]
  `;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}

        <span
          className="
            translate-x-[-3px]
            opacity-0
            transition-all
            duration-200
            group-hover:translate-x-0
            group-hover:opacity-100
          "
        >
          <ArrowIcon />
        </span>
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/* =========================================================
   MAIN FOOTER
========================================================= */

export function Footer() {
  const year = new Date().getFullYear();

  const [locationOpen, setLocationOpen] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState(
    locations[0]
  );

  /* =======================================================
     BACK TO TOP
  ======================================================== */

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full bg-white font-sans text-[#465481]">
      {/* =====================================================
          TOP FOOTER
      ====================================================== */}

      <div className="border-t border-[#D3DCEB]">
        <div
          className="
            mx-auto
            w-full
            max-w-[1640px]
            px-8
            py-14
            md:px-12
            md:py-16
            lg:px-16
            lg:py-[58px]
            xl:px-20
          "
        >
          <div
            className="
              grid
              grid-cols-1
              gap-12
              sm:grid-cols-2
              lg:grid-cols-4
              lg:gap-14
              xl:gap-24
            "
          >
            {/* =================================================
                SERVICES
            ================================================== */}

            <FooterColumn title="Services">
              {services.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>
                    {item.label}
                  </FooterLink>
                </li>
              ))}
            </FooterColumn>

            {/* =================================================
                COMPANY
            ================================================== */}

            <FooterColumn title="Company">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>
                    {item.label}
                  </FooterLink>
                </li>
              ))}
            </FooterColumn>

            {/* =================================================
                MORE FROM US
            ================================================== */}

            <FooterColumn title="More From Us">
              {verticalLinks.map((item) => (
                <li key={item.href}>
                  <FooterLink
                    href={item.href}
                    external={item.external}
                  >
                    {item.label}
                  </FooterLink>
                </li>
              ))}
            </FooterColumn>

            {/* =================================================
                SUPPORT
            ================================================== */}

            <FooterColumn title="Support">
              {supportLinks.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>
                    {item.label}
                  </FooterLink>
                </li>
              ))}
            </FooterColumn>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM BAR
      ====================================================== */}

      <div className="border-t border-[#D3DCEB]">
        <div
          className="
            mx-auto
            flex
            w-full
            max-w-[1640px]
            flex-col
            gap-7
            px-8
            py-7
            md:px-12
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:gap-8
            lg:px-16
            xl:px-20
          "
        >
          {/* =================================================
              LOCATION SELECTOR
          ================================================== */}

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setLocationOpen((prev) => !prev)
              }
              aria-expanded={locationOpen}
              className="
                flex
                h-[62px]
                min-w-[280px]
                md:min-w-[300px]
                items-center
                justify-between
                gap-5
                rounded-[5px]
                bg-[#F1F5FC]
                px-4
                text-[16px]
                text-[#465481]
                transition-colors
                duration-200
                hover:bg-[#EAF0FA]
              "
            >
              <span className="flex items-center gap-3">
                <GlobeIcon />

                <span>{selectedLocation.name}</span>
              </span>

              <ChevronDown />
            </button>

            {/* =================================================
                LOCATION DROPDOWN
            ================================================== */}

            {locationOpen && (
              <div
                className="
                  absolute
                  bottom-[72px]
                  left-0
                  z-50
                  w-[300px]
                  overflow-hidden
                  rounded-lg
                  border
                  border-[#D3DCEB]
                  bg-white
                  shadow-[0_12px_35px_rgba(30,48,90,0.15)]
                "
              >
                {locations.map((location) => (
                  <button
                    key={location.name}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(location);
                      setLocationOpen(false);
                    }}
                    className="
                      block
                      w-full
                      px-5
                      py-4
                      text-left
                      transition-colors
                      duration-200
                      hover:bg-[#F1F5FC]
                    "
                  >
                    <span
                      className="
                        block
                        text-[14px]
                        font-medium
                        text-[#344A7C]
                      "
                    >
                      {location.name}
                    </span>

                    <span
                      className="
                        mt-1
                        block
                        text-[12px]
                        leading-relaxed
                        text-slate-400
                      "
                    >
                      {location.phone}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* =================================================
              SOCIAL ICONS
          ================================================== */}

          <div
            className="
              flex
              items-center
              gap-7
              lg:ml-8
              lg:mr-auto
            "
          >
            {/* Facebook */}

            <a
              href="#"
              aria-label="Facebook"
              className="
                text-[#465481]
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:text-[#0038A8]
              "
            >
              <FacebookIcon />
            </a>

            {/* LinkedIn */}

            <a
              href="#"
              aria-label="LinkedIn"
              className="
                text-[#465481]
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:text-[#0038A8]
              "
            >
              <LinkedinIcon />
            </a>

            {/* X */}

            <a
              href="#"
              aria-label="X"
              className="
                text-[#465481]
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:text-[#0038A8]
              "
            >
              <XIcon />
            </a>

            {/* YouTube */}

            <a
              href="#"
              aria-label="YouTube"
              className="
                text-[#465481]
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:text-[#0038A8]
              "
            >
              <YoutubeIcon />
            </a>
          </div>

          {/* =================================================
              COPYRIGHT
          ================================================== */}

          <p
            className="
              text-[14px]
              md:text-[15px]
              tracking-[-0.01em]
              text-[#465481]
              lg:whitespace-nowrap
            "
          >
            Copyright © {year} The Website Makers
          </p>

          {/* =================================================
              BACK TO TOP
          ================================================== */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
              group
              flex
              h-[62px]
              w-[62px]
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-[#4C7DFF]
              bg-[#6A8DFF]
              text-white
              shadow-[0_0_0_3px_rgba(106,141,255,0.08)]
              transition-all
              duration-300
              hover:scale-105
              hover:bg-[#587CF0]
              active:scale-95
            "
          >
            <span
              className="
                transition-transform
                duration-300
                group-hover:-translate-y-1
              "
            >
              <ArrowUpIcon />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}