import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import backgroundImage from "../../assets/home page/background_image.png";
import heroImage from "../../assets/AboutUsImg/mmr7.png";
import { getSEOData } from "../../data/seoData.js";

export default function Hero() {
  const shouldReduce = useReducedMotion();
  const seo = getSEOData("/about-us");

  const fadeIn = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 16 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        delay: custom * 0.1,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section className="relative isolate w-full overflow-hidden bg-cream border-b border-[#B9935A]/20 ">

      {/* Blueprint Watermark */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-[0.10]"
      />

      {/* INTRODUCTION */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-center px-4 pt-24 pb-8 text-center sm:px-8 sm:pt-28 sm:pb-10 md:pt-32 md:pb-12 lg:px-12 lg:pt-36 lg:pb-14">

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          <span className="font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            Est. 2018 · Nagpur, Maharashtra
          </span>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mt-5 w-full"
        >
          <h1 className="mx-auto max-w-[1250px] font-display text-4xl font-black uppercase leading-[1.08] tracking-tight text-gold sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px]">
           Building Trust as a Leading <br />
           <span className="font-bold text-gold text-3xl">  Real Estate Developer in Nagpur</span> 
          </h1>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mt-5 max-w-6xl sm:mt-7"
        >
          <p className="mx-auto mt-5 font-sans text-sm text-justify font-bold leading-relaxed text-text-light sm:mt-10 text-pretty">
           Established in 2018, Devprath Constructions LLP is a Nagpur-based construction and real estate development
company backed by over 15 years of experience in the construction industry. We are committed to creating quality
residential spaces with a focus on thoughtful planning, modern architecture and lasting value.
With a strong commitment to quality, transparency and customer satisfaction, we aim to make homeownership a
rewarding experience. Our residential development, Mangalmurti Residency at Parsodi, Wardha Road, Nagpur,
reflects our approach towards comfortable living and well-planned homes
          </p>
        </motion.div>

      </div>

      {/* SECOND IMAGE */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduce ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 mx-auto mb-4 mt-2 w-[calc(100%-2rem)] sm:mb-5 sm:mt-3 sm:w-[calc(100%-4rem)] lg:mb-6 lg:mt-4 lg:w-[calc(100%-6rem)]"
      >
        <img
          src={heroImage}
          alt={seo?.imageAlt?.[1] ?? "Mangalmurti Residency – Premium Residential Project Nagpur"}
          className="block aspect-[21/9] w-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

    </section>
  );
}





