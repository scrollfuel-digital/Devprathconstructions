import React, { useRef, useState } from "react";
import heroVideo from "../../../assets/videos/home_page_hero.mp4";
import heroposter from "../../../assets/home page/home_hero-poster.png";
import { getSEOData } from "../../../data/seoData.js";
export const HeroSection = () => {
  const seo = getSEOData("/");
  const videoRef = useRef(null);
  const lastTimeRef = useRef(0);
  const [cycleKey, setCycleKey] = useState(0);

  const handleVideoEnded = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => { });
    }
    setCycleKey((prev) => prev + 1);
  };

  const handleTimeUpdate = (e) => {
    const current = e.target.currentTime;
    if (current < lastTimeRef.current && lastTimeRef.current > 8) {
      setCycleKey((prev) => prev + 1);
    }
    lastTimeRef.current = current;
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center text-center overflow-hidden">
      {/* SEO Headings - Visually Hidden */}
      <div className="sr-only">
        <h1>{seo?.h1}</h1>
        <h2>{seo?.h2}</h2>
      </div>
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          src={heroVideo}
          poster={heroposter}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={handleVideoEnded}
          onTimeUpdate={handleTimeUpdate}
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div
        key={cycleKey}
        className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 flex flex-col items-center justify-center text-center"
      >
        <div
          className="font-display font-serif tracking-tight leading-none"
          style={{ fontSize: "clamp(1rem, 3.8vw, 2.5rem)" }}
        >
          <div className="inline-block overflow-hidden text-white hero-reveal">
            <span className="inline-block font-black hero-slidein tracking-wide pb-2">
              Affordable &amp; Mid Segment
            </span>
          </div>
          <br />
          <div className="inline-block overflow-hidden text-white hero-reveal">
            <span className="inline-block font-black hero-slidein tracking-wide">
                2 &amp; 3 BHK Flats
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;