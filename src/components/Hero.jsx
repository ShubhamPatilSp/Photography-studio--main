"use client";
import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

const Hero = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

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
    // Add more categories as needed
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4 },
    },
  };

  const textVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.3 },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const buttonVariants = {
    hidden: { x: 20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3 },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.95 },
  };

  return (
    <motion.section
      ref={ref}
      id="home"
      className="bg-black pt-16 md:pt-24 pb-8 md:pb-12 min-w-[100vw] overflow-x-hidden"
      variants={containerVariants}
      initial="hidden"
      animate={controls}
    >
      <div className="w-screen px-0 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-16 space-y-8 md:space-y-0 px-4">
          <motion.div
            variants={itemVariants}
            className="text-center md:text-left"
          >
            <motion.p
              variants={textVariants}
              className="text-gray-400 text-xs md:text-sm uppercase tracking-wider mb-2"
            >
              STUNNING PHOTOGRAPHY BY
            </motion.p>
            <motion.h1
              variants={textVariants}
              className="text-white text-4xl md:text-6xl font-light"
            >
              DAMIEN BRAUN
            </motion.h1>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center md:items-end"
          >
            <div className="flex items-center gap-2">
              <motion.span
                variants={textVariants}
                className="text-white text-4xl md:text-7xl font-light"
              >
                LET&apos;S
              </motion.span>
              <motion.div
                variants={buttonVariants}
                whileHover={{ scale: 1.1, rotate: 45 }}
                whileTap={{ scale: 0.95 }}
                className="bg-indigo-600 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 md:h-6 md:w-6 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.div>
            </div>
            <motion.span
              variants={textVariants}
              className="text-white text-4xl md:text-7xl font-light text-center md:text-right"
            >
              WORK TOGETHER
            </motion.span>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="overflow-hidden mb-6 md:mb-8 px-4 w-screen"
        >
          <motion.div
            className="flex gap-4 md:gap-8 whitespace-nowrap w-full"
            animate={{
              x: [0, -1000],
              transition: {
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              },
            }}
          >
            {categories.map((category, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-1 md:gap-2"
                variants={itemVariants}
              >
                <span className="text-white text-xs md:text-sm">
                  {category}
                </span>
                <motion.span
                  className="text-white text-xs md:text-base"
                  animate={{
                    scale: [1, 1.2, 1],
                    transition: { duration: 2, repeat: Infinity },
                  }}
                >
                  ★
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={imageVariants}
          className="relative aspect-[16/9] w-full max-h-[250px] md:max-h-[600px] px-4"
        >
          <motion.div className="absolute inset-0" variants={imageVariants}>
            <Image
              src="/Images Container.png"
              alt="Photography Portfolio"
              fill
              className="object-contain rounded-xl md:rounded-2xl"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
              quality={100}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
