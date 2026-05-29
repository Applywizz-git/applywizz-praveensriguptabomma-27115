import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Download, ArrowRight, Award, Cloud } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = personalInfo.name;

  // ✨ Typewriter effect
  useEffect(() => {
    let i = 0;
    const typeWriter = () => {
      if (i <= fullText.length) {
        setDisplayedText(fullText.slice(0, i));
        i++;
        setTimeout(typeWriter, 80);
      }
    };
    setTimeout(typeWriter, 500);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const floatingBadges = [
    {
      icon: <Cloud className="h-4 w-4" />,
      text: "Salesforce Cloud",
      delay: 0.4,
      color: "from-amber-400 to-orange-500",
    },
    {
      icon: <Award className="h-4 w-4" />,
      text: "3+ Years Exp",
      delay: 0.6,
      color: "from-yellow-400 to-amber-600",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-amber-950 via-[#1a1306] to-[#0a0702]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center z-10"
        >
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl lg:text-7xl font-bold mb-6"
          >
            <span className="text-gray-200 block mb-4">Hi, I'm</span>
            <span className="gradient-text bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
              {displayedText}
            </span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-1 h-12 bg-amber-400 ml-2 align-middle"
            />
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-2xl lg:text-3xl text-gray-300 mb-8 font-medium"
          >
            {personalInfo.title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-lg lg:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            Salesforce Developer specializing in delivering scalable automations, integrations, and secure CRM workflows across Financial Services Cloud, Service Cloud, and Experience Cloud.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-all duration-300 shadow-lg shadow-amber-500/25"
            >
              View My Work
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              asChild
              className="border border-amber-500/50 text-amber-400 px-8 py-3 rounded-lg font-semibold hover:border-amber-400 hover:bg-amber-500/10 transition-all duration-300"
            >
              <a href={personalInfo.resume} download>
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating Badges */}
        {floatingBadges.map((badge, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -15, 0],
            }}
            transition={{
              delay: 1.5 + badge.delay,
              duration: 0.8,
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`absolute hidden md:flex ${index === 0 ? "top-2/4 -left-8 lg:-left-24" : "bottom-2/4 -right-8 lg:-right-24"
              } bg-gradient-to-r ${badge.color} text-white px-4 py-2.5 rounded-2xl shadow-xl border border-white/10 backdrop-blur-md items-center gap-2 text-sm font-semibold z-0`}
          >
            {badge.icon}
            {badge.text}
          </motion.div>
        ))}

        {/* Decorative background glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-lg max-h-lg bg-amber-500/10 blur-[100px] rounded-full pointer-events-none z-0"></div>
      </div>
    </section>
  );
};

export default Hero;

