import React from "react";
import projectHeroVideo from "../../../assets/videos/Reception_Devprath.mp4";
import hero_poster from "../../../assets/Project/hero-poster.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen min-h-[500px] overflow-hidden">
      <img
        src={hero_poster}
        alt="Mangalmurti Residency"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <video
        src={projectHeroVideo}
        poster={hero_poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="relative h-full w-full object-cover"
      />
    </section>
  );
};

export default HeroSection;