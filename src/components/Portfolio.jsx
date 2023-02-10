/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Portfolio = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const projects = [
    {
      title: "Faces of Resilience",
      date: "March 2022",
      image: "/portfolio2.png",
      link: "#",
    },
    {
      title: "A Wedding Tale",
      date: "January 2020",
      image: "/portfolio1.png",
      link: "#",
    },
    {
      title: "Product Elegance",
      date: "January 2020",
      image: "portfolio3.png",
      link: "#",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      window.innerWidth < 768
        ? (prev + 1) % projects.length
        : (prev + 1) % Math.ceil(projects.length / 3)
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      window.innerWidth < 768
        ? (prev - 1 + projects.length) % projects.length
        : (prev - 1 + Math.ceil(projects.length / 3)) %
          Math.ceil(projects.length / 3)
    );
  };

  const handleViewProject = () => {
    nextSlide();
  };

  return (
    <motion.div
      ref={ref}
      className="bg-black text-white md:py-0"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      exit={{ opacity: 0 }}
      id="portfolio"
    >
      {/* Mobile Layout */}b
      <div className="block md:hidden px-4 pt-4 pb-8">
        <p className="text-xs text-neutral-400 uppercase">PORTFOLIO</p>
        <div className="flex flex-col space-y-3 mb-6">
          <h2 className="text-xl font-light">EXPLORE MY PHOTOGRAPHY WORK.</h2>
          <motion.button
            className="bg-neutral-900/80 backdrop-blur-sm text-sm px-4 py-2 rounded-lg w-fit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Works →
          </motion.button>
        </div>

        {/* Mobile Project Slider */}
        <div className="mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="relative rounded-2xl overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div className="aspect-[4/5]">
                <img
                  src={projects[currentSlide].image}
                  alt={projects[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />
              </motion.div>

              <motion.div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="space-y-1">
                  <p className="text-sm text-neutral-400">
                    {projects[currentSlide].date}
                  </p>
                  <h3 className="text-lg font-light">
                    {projects[currentSlide].title}
                  </h3>
                  <motion.button
                    className="flex items-center gap-1 text-sm mt-2"
                    whileHover={{ x: 5 }}
                    onClick={handleViewProject}
                  >
                    VIEW PROJECT
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <motion.button
              onClick={prevSlide}
              className="p-3 rounded-full bg-neutral-900"
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={nextSlide}
              className="p-3 rounded-full bg-neutral-900"
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
      {/* Desktop Layout - Keep Existing Code */}
      <div className="hidden md:block container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          className="mb-12"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.p
            className="text-neutral-400 text-sm tracking-wide mb-4"
            variants={textVariants}
          >
            PORTFOLIO
          </motion.p>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <motion.h2
              className="text-4xl lg:text-6xl font-light tracking-tight"
              variants={textVariants}
            >
              EXPLORE MY PHOTOGRAPHY WORK.
            </motion.h2>
            <div className="flex items-center gap-3">
              <motion.button
                onClick={prevSlide}
                className="p-4 rounded-full bg-neutral-900/80 hover:bg-neutral-800 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              <motion.button
                onClick={nextSlide}
                className="p-4 rounded-full bg-neutral-900/80 hover:bg-neutral-800 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
              <motion.button
                className="ml-4 px-6 py-3 bg-neutral-900/80 hover:bg-neutral-800 rounded-full transition-colors flex items-center gap-2"
                whileHover={{ scale: 1.05, x: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Works
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            key={currentSlide}
          >
            {projects
              .slice(currentSlide * 3, currentSlide * 3 + 3)
              .map((project, index) => (
                <motion.div
                  key={project.title}
                  className="group relative rounded-3xl overflow-hidden cursor-pointer"
                  variants={projectVariants}
                  whileHover="hover"
                  custom={index}
                  layout
                >
                  <motion.div
                    className="aspect-[4/5] overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={
                        inView
                          ? { scale: 1, opacity: 1 }
                          : { scale: 1.2, opacity: 0 }
                      }
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />
                  </motion.div>

                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ delay: 0.2 }}
                  >
                    <div className="space-y-2">
                      <motion.p
                        className="text-neutral-400 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                        }
                        transition={{ delay: 0.3 }}
                      >
                        {project.date}
                      </motion.p>
                      <motion.h3
                        className="text-2xl font-light"
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                        }
                        transition={{ delay: 0.4 }}
                      >
                        {project.title}
                      </motion.h3>
                      <motion.div
                        className="h-0 group-hover:h-8 overflow-hidden"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      >
                        <motion.button
                          className="flex items-center gap-2 text-sm mt-4"
                          whileHover={{ x: 10 }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          VIEW PROJECT
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Portfolio;
