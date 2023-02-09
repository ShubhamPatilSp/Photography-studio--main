"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Footer = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  // Add navigation object
  const navigation = {
    Company: {
      About: "#",
      Services: "#",
      Contact: "#",
      Blog: "#",
    },
    Services: {
      "Wedding Photography": "#",
      "Event Coverage": "#",
      "Portrait Sessions": "#",
      "Commercial Shoots": "#",
    },
    Legal: {
      "Privacy Policy": "#",
      "Terms of Service": "#",
      "Cookie Policy": "#",
      Disclaimer: "#",
    },
    Support: {
      FAQ: "#",
      "Contact Us": "#",
      Pricing: "#",
      Booking: "#",
    },
  };

  // Add socialLinks array
  const socialLinks = [
    {
      name: "Instagram",
      url: "#",
      icon: "fab fa-instagram",
    },
    {
      name: "Twitter",
      url: "#",
      icon: "fab fa-twitter",
    },
    {
      name: "Facebook",
      url: "#",
      icon: "fab fa-facebook",
    },
    {
      name: "LinkedIn",
      url: "#",
      icon: "fab fa-linkedin",
    },
  ];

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

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const linkVariants = {
    hidden: {
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
    },
    hover: {
      x: 10,
      color: "#fff",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
    },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  return (
    <motion.footer
      ref={ref}
      className="bg-black text-white pt-12 md:pt-20 pb-8 "
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Top Section - Mobile */}
        <motion.div className="block md:hidden mb-12" variants={itemVariants}>
          <motion.p
            className="text-xs text-gray-400 uppercase mb-3"
            variants={itemVariants}
          >
            A MORE MEANINGFUL HOME FOR PHOTOGRAPHY
          </motion.p>
          <motion.div className="flex flex-col gap-2" variants={itemVariants}>
            <motion.h2 className="text-2xl" variants={itemVariants}>
              LET'S
            </motion.h2>
            <motion.h2 className="text-2xl mb-4" variants={itemVariants}>
              WORK TOGETHER
            </motion.h2>
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-600 text-white w-[160px] py-2 rounded-full flex items-center justify-center gap-1 hover:bg-indigo-700 transition-colors"
            >
              <span>Contact Now</span>
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </motion.svg>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Top Section - Desktop */}
        <motion.div className="hidden md:block mb-20" variants={itemVariants}>
          <motion.p className="text-gray-400 mb-4" variants={itemVariants}>
            A MORE MEANINGFUL HOME FOR PHOTOGRAPHY
          </motion.p>
          <motion.div
            className="flex items-center gap-4"
            variants={itemVariants}
          >
            <motion.h2 className="text-4xl" variants={itemVariants}>
              LET&apos;S
            </motion.h2>
            <div className="flex flex-col">
              <motion.h2 className="text-4xl" variants={itemVariants}>
                WORK TOGETHER
              </motion.h2>
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap={{ scale: 0.95 }}
                className="bg-indigo-600 text-white w-[160px] py-2 rounded-full mt-4 flex items-center justify-center gap-1 hover:bg-indigo-700 transition-colors"
              >
                <span>Contact Now</span>
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </motion.svg>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Navigation Links - Mobile */}
        <div className="block md:hidden">
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <motion.div variants={itemVariants}>
                <h3 className="text-xs text-gray-400 uppercase mb-3">HOME</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-sm">
                      ABOUT ME
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      MY WORKS
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      TESTIMONIALS
                    </a>
                  </li>
                </ul>
              </motion.div>
              <motion.div variants={itemVariants}>
                <h3 className="text-xs text-gray-400 uppercase mb-3">
                  PORTFOLIO
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-sm">
                      EVENTS
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      PORTRAIT
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      BRANDING
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      COMMERCIALE
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      WEDDING
                    </a>
                  </li>
                </ul>
              </motion.div>
            </div>
            <div className="space-y-6">
              <motion.div variants={itemVariants}>
                <h3 className="text-xs text-gray-400 uppercase mb-3">
                  CLIENTS
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-sm">
                      KLOVESTO
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      NUKEWAY
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      CLOVEN'S
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      MENVOL
                    </a>
                  </li>
                </ul>
              </motion.div>
              <motion.div variants={itemVariants}>
                <h3 className="text-xs text-gray-400 uppercase mb-3">
                  SERVICES
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-sm">
                      PORTRAITS
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      EVENTS
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm">
                      COMMERCIAL
                    </a>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Navigation Links - Desktop */}
        <motion.div
          className="hidden md:grid md:grid-cols-4 gap-12 mb-20"
          variants={containerVariants}
        >
          {Object.entries(navigation).map(([section, links]) => (
            <motion.div key={section} variants={itemVariants}>
              <motion.h3
                className="text-gray-400 mb-6 uppercase"
                variants={itemVariants}
              >
                {section}
              </motion.h3>
              <motion.ul className="space-y-4" variants={containerVariants}>
                {Object.entries(links).map(([name, url]) => (
                  <motion.li
                    key={name}
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    <motion.a
                      href={url}
                      className="hover:text-gray-300 transition-colors"
                      variants={linkVariants}
                    >
                      {name}
                    </motion.a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-neutral-800"
          variants={containerVariants}
        >
          {/* Policy Links */}
          <motion.div
            className="flex gap-4 md:gap-6 mb-6 md:mb-0 text-sm md:text-base"
            variants={itemVariants}
          >
            <motion.a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Terms & Conditions
            </motion.a>
            <motion.a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex gap-6 mb-6 md:mb-0"
            variants={containerVariants}
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className={`${social.icon} text-xl`}></i>
              </motion.a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.p
            className="text-xs md:text-sm text-gray-400 text-center md:text-left"
            variants={itemVariants}
          >
            © 2024 Damien Braun Photography. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
