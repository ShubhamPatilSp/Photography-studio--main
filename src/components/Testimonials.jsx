"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Import icons

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Add testimonials data
  const testimonials = [
    {
      name: "John Doe",
      location: "New York, USA",
      rating: 5,
      text: "Amazing photographer! Captured our wedding beautifully.",
      socials: {
        instagram: "#",
        twitter: "#",
      },
    },
    {
      name: "Jane Smith",
      location: "London, UK",
      rating: 5,
      text: "Incredible attention to detail. Highly recommended!",
      socials: {
        instagram: "#",
        twitter: "#",
      },
    },
    {
      name: "Mike Johnson",
      location: "Paris, France",
      rating: 5,
      text: "Professional and creative. The photos are stunning!",
      socials: {
        instagram: "#",
        twitter: "#",
      },
    },
    // Add more testimonials as needed
  ];

  // Add navigation functions
  const prevSlide = () => {
    if (window.innerWidth < 768) {
      // For mobile: cycle through all testimonials
      setCurrentSlide((prev) =>
        prev === 0 ? testimonials.length - 1 : prev - 1
      );
    } else {
      // For desktop: keep existing behavior
      setCurrentSlide((prev) =>
        prev === 0 ? Math.floor(testimonials.length / 3) - 1 : prev - 1
      );
    }
  };

  const nextSlide = () => {
    if (window.innerWidth < 768) {
      // For mobile: cycle through all testimonials
      setCurrentSlide((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    } else {
      // For desktop: keep existing behavior
      setCurrentSlide((prev) =>
        prev === Math.floor(testimonials.length / 3) - 1 ? 0 : prev + 1
      );
    }
  };

  // Add useInView hook
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  // Animation variants
  const containerVariants = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const headerVariants = {
    hidden: {
      opacity: 0,
      y: -30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  return (
    <section ref={ref} className="bg-black text-white py-20 md:px-6">
      <motion.div
        className="container mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Mobile Header */}
        <div className="block md:hidden px-4">
          <motion.p
            className="text-xs text-gray-400 uppercase"
            variants={headerVariants}
          >
            TESTIMONIALS
          </motion.p>
          <motion.h2
            className="text-xl font-light mb-3"
            variants={headerVariants}
          >
            WHAT MY CLIENTS SAY
          </motion.h2>
          <motion.button
            className="bg-neutral-900/80 backdrop-blur-sm text-sm px-4 py-2 rounded-lg mb-6"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Testimonials →
          </motion.button>
          <div className="mb-6">
            <p className="text-sm text-gray-400">Total Reviews</p>
            <motion.p
              className="text-3xl"
              animate={
                inView
                  ? { scale: [1, 1.2, 1], transition: { duration: 0.5 } }
                  : {}
              }
            >
              323
            </motion.p>
          </div>
        </div>

        {/* Desktop Header - Hide on Mobile */}
        <motion.div className="hidden md:block mb-16" variants={headerVariants}>
          <motion.p className="text-gray-400 mb-2" variants={headerVariants}>
            TESTIMONIALS
          </motion.p>
          <div className="flex justify-between items-center">
            <motion.div variants={headerVariants}>
              <h2 className="text-5xl font-light mb-4">WHAT MY CLIENTS SAY</h2>
              <p className="text-gray-400">Total Reviews</p>
              <motion.p
                className="text-4xl"
                animate={
                  inView
                    ? {
                        scale: [1, 1.2, 1],
                        transition: { duration: 0.5 },
                      }
                    : {}
                }
              >
                323
              </motion.p>
            </motion.div>
            <div className="flex items-center gap-4">
              <motion.button
                variants={cardVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevSlide}
                className="p-4 rounded-full bg-neutral-900 hover:bg-neutral-800 transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              <motion.button
                variants={cardVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextSlide}
                className="p-4 rounded-full bg-neutral-900 hover:bg-neutral-800 transition"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
              <motion.button
                variants={cardVariants}
                whileHover={{ scale: 1.05, x: 10 }}
                whileTap={{ scale: 0.95 }}
                className="ml-4 px-6 py-3 bg-neutral-900 hover:bg-neutral-800 rounded-full transition"
              >
                View All Testimonials →
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Mobile Testimonials Slider */}
        <div className="block md:hidden px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="bg-neutral-900 rounded-2xl p-6"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <motion.div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg mb-1">
                    {testimonials[currentSlide % testimonials.length].name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {testimonials[currentSlide % testimonials.length].location}
                  </p>
                </div>
                <div className="flex gap-2">
                  {Object.entries(
                    testimonials[currentSlide % testimonials.length].socials
                  ).map(([platform, link]) => (
                    <motion.a
                      key={platform}
                      href={link}
                      className="p-1.5 rounded-full bg-neutral-800"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <i className={`fab fa-${platform}`}></i>
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              <motion.div className="flex gap-1 mb-3">
                {[
                  ...Array(
                    testimonials[currentSlide % testimonials.length].rating
                  ),
                ].map((_, i) => (
                  <motion.svg
                    key={i}
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </motion.div>

              <motion.p className="text-sm text-gray-300">
                {testimonials[currentSlide % testimonials.length].text}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="flex justify-center gap-3 mt-6">
            <motion.button
              onClick={prevSlide}
              className="p-3 rounded-full bg-neutral-900/80 backdrop-blur-sm"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={nextSlide}
              className="p-3 rounded-full bg-neutral-900/80 backdrop-blur-sm"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Desktop Testimonials Grid - Hide on Mobile */}
        <div className="hidden md:block">
          <AnimatePresence mode="wait">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              key={currentSlide}
            >
              {testimonials
                .slice(currentSlide * 3, currentSlide * 3 + 3)
                .map((testimonial, index) => (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    whileHover="hover"
                    className="bg-neutral-900 rounded-3xl p-8"
                  >
                    <motion.div
                      className="flex justify-between items-start mb-6"
                      variants={cardVariants}
                    >
                      <div>
                        <h3 className="text-xl mb-1">{testimonial.name}</h3>
                        <p className="text-gray-400 text-sm">
                          {testimonial.location}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {Object.entries(testimonial.socials).map(
                          ([platform, link], i) => (
                            <motion.a
                              key={platform}
                              href={link}
                              whileHover={{ scale: 1.2, rotate: 5 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 transition"
                            >
                              <i className={`fab fa-${platform}`}></i>
                            </motion.a>
                          )
                        )}
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex gap-1 mb-4"
                      variants={cardVariants}
                    >
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.svg
                          key={i}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          animate={
                            inView
                              ? {
                                  scale: [1, 1.2, 1],
                                  transition: { delay: i * 0.1 },
                                }
                              : {}
                          }
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </motion.svg>
                      ))}
                    </motion.div>

                    <motion.p className="text-gray-300" variants={cardVariants}>
                      {testimonial.text}
                    </motion.p>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
