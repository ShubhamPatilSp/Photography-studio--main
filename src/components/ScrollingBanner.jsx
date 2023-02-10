"use client";
import { motion } from "framer-motion";

const ScrollingBanner = () => {
  const categories = [
    "EVENT PHOTOGRAPHY",
    "COMMERCIAL PHOTOGRAPHY",
    "PRODUCT PHOTOGRAPHY",
    "WEDDING PHOTOGRAPHY",
    "LANDSCAPE PHOTOGRAPHY",
    "BRANDING PHOTOGRAPHY",
    "PORTRAIT PHOTOGRAPHY",
    "EVENT PHOTOGRAPHY",
    "COMMERCIAL PHOTOGRAPHY",
    "PRODUCT PHOTOGRAPHY",
    "WEDDING PHOTOGRAPHY",
    "LANDSCAPE PHOTOGRAPHY",
    "BRANDING PHOTOGRAPHY",
    "PORTRAIT PHOTOGRAPHY",
    "EVENT PHOTOGRAPHY",
    "COMMERCIAL PHOTOGRAPHY",
    "PRODUCT PHOTOGRAPHY",
    "WEDDING PHOTOGRAPHY",
    "LANDSCAPE PHOTOGRAPHY",
    "BRANDING PHOTOGRAPHY",
    "PORTRAIT PHOTOGRAPHY",
  ];

  // Duplicate the categories to create a seamless loop
  const duplicatedCategories = [...categories, ...categories];

  const StarIcon = () => (
    <svg
      className="w-4 h-4 text-indigo-500"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0L14.645 8.35454H23.4127L16.3838 13.5909L19.0289 21.9454L12 16.7091L4.97106 21.9454L7.61616 13.5909L0.587322 8.35454H9.35495L12 0Z" />
    </svg>
  );

  return (
    <div className="relative w-full overflow-hidden bg-neutral-900 py-4">
      <div className="absolute top-0 w-full h-[1px] bg-neutral-800" />
      <div className="absolute bottom-0 w-full h-[1px] bg-neutral-800" />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          x: {
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {duplicatedCategories.map((category, index) => (
          <div key={index} className="flex items-center gap-4 px-8">
            <StarIcon />
            <span className="text-white text-sm tracking-wider">
              {category}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Gradient overlays for smooth fade effect */}
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-neutral-900 to-transparent" />
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-neutral-900 to-transparent" />
    </div>
  );
};

export default ScrollingBanner;
