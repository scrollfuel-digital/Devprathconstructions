import React from "react";
import { CountUpNumber } from "../../../components/common/CountUpNumber.jsx";
import CTAButton from "../../../components/common/CTAButton.jsx";
import ScrollReveal from "../../../components/common/ScrollReveal.jsx";

import backgroundImage from "../../../assets/home page/background_image.png";

export default function DevprathAbout() {
  const stats = [
    {
      number: (
        <CountUpNumber
          value={2018}
          duration={2600}
          useGrouping={false}
        />
      ),
      label: "Founded",
      detail: "Established 28 November 2018",
    },
    {
      number: (
        <CountUpNumber
          value={20}
          suffix="+"
          duration={2600}
        />
      ),
      label: "Years of Synergy",
      detail: "Partnership of Hemal Nadiyana & Sunil Patil",
    },
    {
      number: (
        <CountUpNumber
          value={9}
          prefix="0"
          duration={2600}
        />
      ),
      label: "Developments",
      detail: "Completed across central Nagpur",
    },
    {
      number: (
        <CountUpNumber
          value={500}
          suffix="+"
          duration={2600}
        />
      ),
      label: "Happy Families",
      detail: "Homeowners across delivered landmarks",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-cream px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      {/* Architectural Watermark */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-[0.18]"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Heading + Description */}
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="mb-5">
              Welcome to
              <span className="block font-bold text-gold">
                Devprath Construction LLP
              </span>
            </h2>
            <h4 className="mb-5 font-display text-xl font-semibold leading-none tracking-tight text-text-dark sm:text-2xl">
              Trusted Real Estate Developer in Nagpur
            </h4>
            <p className="mx-auto mt-5 font-sans text-sm text-justify font-bold leading-relaxed text-text-light sm:mt-10 text-pretty">
              Devprath Constructions LLP is a Nagpur-based construction and real estate development company committed to
              delivering quality residential spaces with modern architecture and thoughtful planning.
              Looking for a 2 or 3 BHK flat in Nagpur? Discover Mangalmurti Residency Series, offering thoughtfully designed homes for
              families seeking comfort, convenience and a better lifestyle. If you are searching for a 2 or 3 BHK flat in Nagpur,
              Mangalmurti Residency at Parsodi, Wardha Road, brings together contemporary living spaces, quality construction
              and convenient connectivity to key locations across the city.
              With a focus on quality, functionality and customer satisfaction, Devprath Constructions aims to make homeownership
              a rewarding experience.
              </p>
          </div>
        </ScrollReveal>

        {/* Statistics */}
        <ScrollReveal>
          <div className="my-5 grid w-full max-w-4xl grid-cols-2 gap-y-5 sm:my-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="relative flex flex-col items-center px-3 text-center sm:px-5"
              >
                <div className="mb-2 font-display text-3xl font-semibold leading-none tracking-tight text-text-dark sm:text-4xl lg:text-[42px]">
                  {stat.number}
                </div>

                <span className="mb-1.5 font-body text-xs font-bold uppercase tracking-[0.18em] text-gold sm:text-sm">
                  {stat.label}
                </span>

              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* CTA Buttons */}
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <CTAButton to="/about-us" label="ABOUT US" />
            <CTAButton to="/contact" label="CONTACT US" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}