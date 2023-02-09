"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll("section[id]");
      let currentSection = activeLink;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
          currentSection = section.getAttribute("id");
        }
      });

      if (currentSection !== activeLink) {
        setActiveLink(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeLink]);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Me" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#services", label: "Services" },
  ];

  const navVariants = {
    hidden: {
      y: -20,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.2,
        staggerChildren: 0.05,
      },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.15,
        delay: index * 0.05,
      },
    }),
    hover: { y: -2, transition: { duration: 0.1 } },
    tap: { scale: 0.95, transition: { duration: 0.1 } },
  };

  const logoVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.2 } },
    hover: { scale: 1.05, transition: { duration: 0.1 } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, x: 10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.2 } },
    hover: { scale: 1.05, transition: { duration: 0.1 } },
    tap: { scale: 0.95 },
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.2,
        staggerChildren: 0.1,
        staggerDirection: -1,
      },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        staggerDirection: 1,
      },
    },
  };

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={`fixed  w-full z-50 transition-all duration-200 
      ${scrolled ? "bg-black/95 backdrop-blur-md py-3" : "bg-transparent py-4"}
      `}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo - adjusted styling */}
          <motion.a
            href="#home"
            variants={logoVariants}
            whileHover="hover"
            className="text-white text-2xl font-light tracking-wider relative z-50"
          >
            DAMIEN
          </motion.a>

          {/* Mobile Menu Button - updated styling */}
          <motion.button
            className="block md:hidden relative z-50 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-7 h-6 flex flex-col justify-between">
              <motion.span
                animate={{
                  rotate: isMenuOpen ? 45 : 0,
                  y: isMenuOpen ? 10 : 0,
                }}
                className="w-full h-[2px] bg-white block transition-all duration-300"
              />
              <motion.span
                animate={{
                  opacity: isMenuOpen ? 0 : 1,
                }}
                className="w-full h-[2px] bg-white block transition-all duration-300"
              />
              <motion.span
                animate={{
                  rotate: isMenuOpen ? -45 : 0,
                  y: isMenuOpen ? -10 : 0,
                }}
                className="w-full h-[2px] bg-white block transition-all duration-300"
              />
            </div>
          </motion.button>

          {/* Mobile Menu Overlay - updated styling */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black md:hidden"
              >
                <div className="flex flex-col items-center justify-center h-full space-y-8">
                  {navLinks.map(({ href, label }) => (
                    <motion.a
                      key={href}
                      href={href}
                      className="text-3xl text-white font-light tracking-wide"
                      onClick={() => {
                        const element = document.querySelector(href);
                        element?.scrollIntoView({ behavior: "smooth" });
                        setIsMenuOpen(false);
                      }}
                    >
                      {label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop Navigation - hide on mobile */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map(({ href, label }, index) => (
              <motion.div key={href} className="relative py-2">
                <motion.a
                  href={href}
                  variants={linkVariants}
                  custom={index}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector(href);
                    element?.scrollIntoView({ behavior: "smooth" });
                    setActiveLink(href.slice(1));
                  }}
                  className={`text-sm sm:text-base ${
                    activeLink === href.slice(1)
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {label}
                  <AnimatePresence>
                    {activeLink === href.slice(1) && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-1 left-0 w-full h-0.5 bg-white"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </AnimatePresence>
                </motion.a>
              </motion.div>
            ))}
          </div>

          {/* Contact Button - Desktop */}
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="hidden lg:block bg-white/10 backdrop-blur-sm text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm border border-white/20 hover:border-white/40 transition-colors"
          >
            Contact Me
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
