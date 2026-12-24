import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import awardWinImg from "../../assets/AboutUsImg/award_win.jpeg";
import projectPartnerImg from "../../assets/AboutUsImg/project_partner.jpeg";
import teamImg from "../../assets/AboutUsImg/team_img.jpeg";
import teamCoreImg from "../../assets/AboutUsImg/team_img_.jpeg";
import { magicalBehindVariant } from "../../constants/magicalBehindVariant";

const TOP_HIGHLIGHTS = [
  {
    id: "award-win",
    image: awardWinImg,
    title: "Excellence in Mid-Segment Homes",
    category: "ET Realty Icons Nagpur 2026",
    aspect: "aspect-[1301/1209]",
  },
  {
    id: "project-partners",
    image: projectPartnerImg,
    title: "Celebrating Milestones Together",
    category: "Leadership & Recognition",
    aspect: "aspect-[100/113]",
  },
];

const TEAM_HIGHLIGHTS = [
  {
    id: "full-team",
    image: teamImg,
    title: "The Devprath Constructions Team",
    category: "Our Strength",
    aspect: "aspect-video",
  },
  {
    id: "core-team",
    image: teamCoreImg,
    title: "Dedicated Core Team",
    category: "People Behind Every Project",
    aspect: "aspect-video",
  },
];

function GalleryCard({ item, onSelect }) {
  return (
    <div
      className="flex flex-col group cursor-pointer"
      onClick={() => onSelect(item)}
    >
      <div
        className={`relative overflow-hidden w-full ${item.aspect} bg-[#FAF7F2] border border-[#B9935A]/20`}
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#1F1E1C]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        <div className="absolute bottom-4 right-4 bg-[#1F1E1C]/85 backdrop-blur-md px-3 py-1.5 border border-[#B9935A]/40 text-[#FAF7F2] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="font-body text-[10px] uppercase tracking-[0.2em] font-semibold text-[#D1B481]">
            Expand View +
          </span>
        </div>
      </div>

      <div className="pt-3.5 flex items-baseline justify-between gap-4">
        <h3 className="font-body text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#1F1E1C] font-semibold transition-colors duration-300 group-hover:text-[#B9935A]">
          {item.title}
        </h3>
        <span className="font-sans text-sm font-bold leading-relaxed text-text-light text-pretty hidden sm:inline">
          {item.category}
        </span>
      </div>
    </div>
  );
}

export default function RecognitionTeamSection() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const variants = magicalBehindVariant(shouldReduceMotion);

  const motionProps = {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.15 },
    variants,
  };

  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-[#F2EDE4] border-t border-[#B9935A]/20 relative">
      <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <motion.div {...motionProps} className="mb-8 sm:mb-10">
          <span className="arch-eyebrow mb-3">Awards &amp; People</span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-tight">
            Recognized <span className="font-bold text-brand-primary">Excellence.</span>
          </h2>
        </motion.div>

        <div className="space-y-8 sm:space-y-10 lg:space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-[1.216fr_1fr] gap-6 sm:gap-8 lg:gap-12 items-start">
            {TOP_HIGHLIGHTS.map((item) => (
              <GalleryCard key={item.id} item={item} onSelect={setSelectedPhoto} />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
            {TEAM_HIGHLIGHTS.map((item) => (
              <GalleryCard key={item.id} item={item} onSelect={setSelectedPhoto} />
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-8 bg-[#1F1E1C]/90 backdrop-blur-md cursor-zoom-out"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col bg-[#FAF7F2] border border-[#B9935A] p-4 sm:p-6 shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-3 border-b border-[#1F1E1C]/15">
                <div>
                  <h4 className="font-display text-lg sm:text-2xl text-[#1F1E1C] font-normal">
                    {selectedPhoto.title}
                  </h4>
                  <p className="font-sans text-sm font-bold leading-relaxed text-text-light text-pretty">
                    {selectedPhoto.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="self-start sm:self-auto font-body text-xs uppercase tracking-[0.2em] text-[#1F1E1C] hover:text-[#B9935A] px-3 py-1.5 border border-[#1F1E1C]/20 cursor-pointer transition-colors"
                >
                  Close &times;
                </button>
              </div>
              <div className="relative w-full h-[55vh] sm:h-[70vh] overflow-hidden bg-[#1F1E1C]">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain object-center"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
