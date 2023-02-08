"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const FAQ = () => {
  const [openQuestions, setOpenQuestions] = useState({});
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  // Add the faqs array
  const faqs = [
    {
      question: "What types of photography services do you offer?",
      answer:
        "We offer a wide range of photography services including weddings, portraits, commercial photography, events, and product photography. Each service is tailored to meet your specific needs and vision.",
    },
    {
      question: "How far in advance should I book your services?",
      answer:
        "For weddings, we recommend booking 6-12 months in advance. For other events and sessions, 2-4 weeks notice is usually sufficient, but availability may vary during peak seasons.",
    },
    {
      question: "What is your pricing structure?",
      answer:
        "Our pricing varies depending on the type of service, duration, and specific requirements. We offer customizable packages to suit different budgets and needs. Contact us for a detailed quote.",
    },
    {
      question: "Do you provide digital files of the photos?",
      answer:
        "Yes, all our packages include high-resolution digital files of your selected images, delivered through a secure online gallery for easy downloading and sharing.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "We understand that plans can change. Our cancellation policy includes a full refund if cancelled 30 days before the event, and partial refund if cancelled within 30 days. Please contact us for specific details.",
    },
    {
      question: "Do you travel for photo shoots?",
      answer:
        "Yes, we are available for travel both domestically and internationally. Travel fees may apply depending on the location and duration of the shoot.",
    },
  ];

  // Add the toggleQuestion function
  const toggleQuestion = (index) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // Update your return statement
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
      className="bg-black pt-5 pb-0 text-white py-20 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.p variants={titleVariants} className="text-gray-400 mb-2">
          FAQ&apos;S
        </motion.p>
        <motion.h2
          variants={titleVariants}
          className="text-5xl font-light mb-16"
        >
          FREQUENTLY ASKED QUESTIONS
        </motion.h2>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="border-b border-neutral-800"
            >
              <motion.button
                whileHover={{ x: 10 }}
                onClick={() => toggleQuestion(index)}
                className="w-full py-6 flex justify-between items-center text-left hover:text-gray-300 transition-colors"
              >
                <span className="text-lg pr-8">{faq.question}</span>
                <motion.span
                  animate={{
                    rotate: openQuestions[index] ? 180 : 0,
                    scale: openQuestions[index] ? 1.2 : 1,
                  }}
                  transition={{
                    duration: 0.3,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="flex-shrink-0"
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
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {openQuestions[index] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                      transition: {
                        height: {
                          duration: 0.4,
                          ease: "easeOut",
                        },
                        opacity: {
                          duration: 0.25,
                          delay: 0.15,
                        },
                      },
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                      transition: {
                        height: {
                          duration: 0.3,
                        },
                        opacity: {
                          duration: 0.25,
                        },
                      },
                    }}
                    className="overflow-hidden"
                  >
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{
                        y: 0,
                        opacity: 1,
                        transition: { delay: 0.2 },
                      }}
                      exit={{ y: 20, opacity: 0 }}
                      className="text-gray-400 pb-6"
                    >
                      {faq.answer}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FAQ;
