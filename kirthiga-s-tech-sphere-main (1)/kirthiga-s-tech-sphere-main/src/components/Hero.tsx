import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Download, Mail, Briefcase } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const titles = [
  "Corporate Trainer",
  "Junior IT Specialist",
  "Full Stack Developer",
  "Research Enthusiast in AI",
  "Passionate Technical Mentor",
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1));
        if (displayText.length === current.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(current.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section className="min-h-screen flex items-center section-padding pt-24 relative z-10">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 1 }}
          className="relative flex-shrink-0"
        >
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent animate-spin-slow opacity-75 blur-sm" />
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-primary/50 profile-glow animate-float">
              <img
                src={profileImg}
                alt="Kirthiga Palaniyappan"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        </motion.div>

        {/* Text Content */}
        <div className="text-center lg:text-left flex-1">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-heading text-lg text-muted-foreground tracking-widest uppercase mb-2"
          >
            Hello, I'm
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4 gradient-text leading-tight"
          >
            Kirthiga Palaniyappan
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="h-10 mb-6"
          >
            <span className="font-heading text-xl md:text-2xl neon-text-gold">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="text-muted-foreground max-w-xl leading-relaxed mb-8 text-sm md:text-base mx-auto lg:mx-0"
          >
            Empowering learners through practical technology training and real-world IT solutions.
            A dedicated trainer who believes in simplifying complex concepts and creating confident,
            industry-ready professionals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <a href="/Kirthiga_Palaniyappan_Resume.pdf" download className="btn-neon-solid flex items-center gap-2">
              <Download size={18} /> Download Resume
            </a>
            <a href="#contact" className="btn-neon flex items-center gap-2">
              <Mail size={18} /> Contact Me
            </a>
            <a href="#experience" className="btn-neon flex items-center gap-2">
              <Briefcase size={18} /> View Experience
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
