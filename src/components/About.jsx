/* eslint-disable @next/next/no-img-element */
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Facebook, Twitter, Linkedin } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  return (
    <section
      ref={ref}
      className="bg-black pt-0 min-h-screen py-12 md:py-16"
      id="about"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-0 mb-10 md:mb-16">
          <div className="space-y-1">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              className="text-gray-500 text-xs md:text-sm tracking-wider"
            >
              ABOUT
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              className="text-white text-3xl md:text-5xl font-light"
            >
              I AM DAMIEN
            </motion.h1>
          </div>
          <motion.button
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            className="bg-zinc-900 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-zinc-800 transition-all text-sm md:text-base"
          >
            Know More →
          </motion.button>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Corner decorations - Hidden on mobile */}
            <div className="hidden md:block absolute -top-8 -left-8 w-24 md:w-32 h-24 md:h-32 rounded-tl-[64px] bg-black border-l-2 border-t-2 border-zinc-800" />
            <div className="hidden md:block absolute -bottom-8 -right-8 w-24 md:w-32 h-24 md:h-32 rounded-br-[64px] bg-black border-r-2 border-b-2 border-zinc-800" />

            {/* Image container */}
            <div className="rounded-2xl md:rounded-3xl overflow-hidden relative z-10">
              <img
                src="/Damien.png"
                alt="Damien"
                className="w-full h-[300px] md:h-[600px] object-cover"
              />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-8 md:space-y-12 py-4 md:py-8"
          >
            {/* Introduction */}
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-white text-xl md:text-2xl flex items-center gap-2">
                <span className="text-indigo-500">✦</span> Introduction
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                My journey as a photographer has been a lifelong quest to
                capture the extraordinary in the ordinary, to freeze fleeting
                moments in time, and to share the world's beauty as I see it.
                Based in the enchanting landscapes of the USA, I find
                inspiration in every corner of this diverse and vibrant country.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-white text-xl md:text-2xl flex items-center gap-2">
                <span className="text-indigo-500">✦</span> Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Email</p>
                  <p className="text-white text-sm md:text-base">
                    damienbraun@gmail.com
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Phone Number</p>
                  <p className="text-white text-sm md:text-base">
                    +00 000000000
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links and Buttons */}
            <div className="flex flex-col space-y-4 md:space-y-6">
              {/* Social Icons */}
              <div className="flex gap-3 md:gap-4">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-8 h-8 md:w-10 md:h-10 bg-zinc-900 rounded-full flex items-center justify-center"
                >
                  <Facebook className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-8 h-8 md:w-10 md:h-10 bg-zinc-900 rounded-full flex items-center justify-center"
                >
                  <Twitter className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-8 h-8 md:w-10 md:h-10 bg-zinc-900 rounded-full flex items-center justify-center"
                >
                  <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </motion.a>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="w-full sm:w-auto bg-zinc-900 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-zinc-800 transition-all text-sm md:text-base"
                >
                  Let's Work
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="w-full sm:w-auto bg-zinc-900 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-zinc-800 transition-all text-sm md:text-base"
                >
                  Download CV
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
