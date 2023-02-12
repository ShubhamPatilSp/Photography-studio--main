"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Services = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  // Animation variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const highlightVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
      },
    }),
  };

  const services = [
    {
      title: "EVENTS",
      description:
        "Our event photography service is dedicated to capturing the magic of your special occasions. Whether it's a wedding, corporate event, or milestone celebration, we're there to document every heartfelt moment. We blend into the background, ensuring natural and candid shots that reflect the emotions of the day.",
      highlights: [
        "COVERAGE FOR WEDDINGS, PARTIES, CORPORATE FUNCTIONS, AND MORE.",
        "SKILLED PHOTOGRAPHERS WHO KNOW HOW TO SEIZE THE MOMENT.",
        "A MIX OF CANDID AND POSED SHOTS FOR A COMPREHENSIVE STORY.",
        "QUICK TURNAROUND FOR YOU TO RELIVE THE DAY'S HIGHLIGHTS.",
        "QUICK TURNAROUND FOR YOU TO RELIVE THE DAY'S HIGHLIGHTS.",
        "QUICK TURNAROUND FOR YOU TO RELIVE THE DAY'S HIGHLIGHTS.",
      ],
      image: "/event-image.png", // Replace with actual image path
    },
    // Add more services here
  ];

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section
      ref={ref}
      id="services"
      className="bg-black text-white md:py-20 md:px-6 overflow-hidden"
    >
      <motion.div
        className="md:container md:mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
      >
        {/* Mobile Header */}
        <div className="block md:hidden px-4 pt-4">
          <p className="text-xs text-gray-400 uppercase">SERVICES</p>
          <h2 className="text-xl font-light mb-2">MY PHOTOGRAPHY SERVICES</h2>
          <motion.button
            className="bg-neutral-900/80 backdrop-blur-sm text-sm px-4 py-2 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Services →
          </motion.button>
        </div>

        {/* Desktop Header with floating animation */}
        <motion.div
          className="hidden md:block mb-16"
          animate={inView ? { y: [0, -10, 0] } : { y: 0 }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <p className="text-gray-400 mb-2">SERVICES</p>
          <div className="flex justify-between items-center">
            <h2 className="text-5xl font-light">MY PHOTOGRAPHY SERVICES</h2>
            <div className="flex items-center gap-4">
              <motion.button
                onClick={prevSlide}
                className="p-4 rounded-full bg-neutral-900 hover:bg-neutral-800 transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </motion.button>
              <motion.button
                onClick={nextSlide}
                className="p-4 rounded-full bg-neutral-900 hover:bg-neutral-800 transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </motion.button>
              <motion.button
                className="ml-4 px-6 py-3 bg-neutral-900 hover:bg-neutral-800 rounded-full transition"
                whileHover={{ scale: 1.05, x: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Services →
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Mobile Content */}
        <div className="block md:hidden">
          <div className="px-4 mt-6">
            <motion.div
              className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-4"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide}
                  src={services[currentSlide].image}
                  alt="Service"
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>
            </motion.div>

            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg">{services[currentSlide].title}</h3>
              <motion.div
                className="bg-indigo-600 p-1.5 rounded-full"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                →
              </motion.div>
            </div>

            <motion.p
              className="text-sm text-gray-400 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {services[currentSlide].description}
            </motion.p>

            {/* Service Highlights for Mobile */}
            <div className="space-y-3">
              <h4 className="text-sm text-gray-400 mb-3">Service Highlights</h4>
              {services[currentSlide].highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 border-b border-neutral-800/50 py-3"
                  variants={highlightVariants}
                  initial="hidden"
                  animate="visible"
                  custom={index}
                >
                  <motion.span
                    className="text-indigo-500"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 360, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  >
                    ✦
                  </motion.span>
                  <p className="text-sm">{highlight}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Content */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-12">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate={inView ? "center" : "enter"}
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
            >
              <h3 className="text-4xl mb-8 flex items-center gap-4">
                {services[currentSlide].title}
                <motion.span
                  className="bg-indigo-600 p-2 rounded"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </motion.span>
              </h3>
              <motion.p
                className="text-gray-400 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {services[currentSlide].description}
              </motion.p>

              <div className="space-y-4">
                <h4 className="text-lg mb-4">Service Highlights</h4>
                {services[currentSlide].highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-4 border-b border-neutral-800 py-4"
                    variants={highlightVariants}
                    initial="hidden"
                    animate="visible"
                    custom={index}
                  >
                    <motion.span
                      className="text-indigo-500"
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 360, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1,
                      }}
                    >
                      ✦
                    </motion.span>
                    <p>{highlight}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Image with parallax effect */}
          <motion.div
            className="relative rounded-3xl overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide}
                src={services[currentSlide].image}
                alt="Service"
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.2 }}
                animate={
                  inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.2 }
                }
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Mobile Navigation Dots */}
        <div className="flex md:hidden justify-center gap-2 mt-6 mb-4">
          {services.map((_, index) => (
            <motion.div
              key={index}
              className={`h-1.5 rounded-full cursor-pointer ${
                currentSlide === index ? "w-4 bg-white" : "w-1.5 bg-gray-600"
              }`}
              whileHover={{ scale: 1.2 }}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
