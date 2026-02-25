import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { useState } from "react";

const experiences = [
  {
    title: "Junior IT Specialist",
    company: "Ethnotech Academy",
    period: "Oct 2025 – Present",
    location: "Bengaluru, Karnataka",
    description:
      "Leading technical sessions, mentoring learners, and supporting development teams with strong foundational programming concepts. Known for delivering structured and impactful learning experiences.",
  },
  {
    title: "Corporate Trainer",
    company: "NextGen Technologies",
    period: "May 2025 – Oct 2025",
    location: "Chennai, Tamil Nadu",
    description:
      "Delivered corporate training programs in Web Development and IT fundamentals. Specialized in employee upskilling and interactive technical workshops. Created simplified learning modules that improved learner understanding and confidence.",
  },
];

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="section-padding relative z-10">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-2xl md:text-4xl text-center mb-16 neon-underline inline-block mx-auto w-fit"
        >
          <span className="gradient-text">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.3 }}
              className={`relative mb-12 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
              } pl-12 md:pl-0`}
            >
              {/* Dot */}
              <div className="absolute left-2.5 md:left-auto top-6 w-4 h-4 rounded-full bg-primary neon-glow md:right-0 md:translate-x-1/2" 
                   style={i % 2 === 0 ? { right: "-8px", left: "auto" } : { left: "-8px" }}
              />

              <div
                className="glass p-6 neon-border cursor-pointer transition-all duration-300 hover:neon-glow"
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase size={16} className="text-primary" />
                  <h3 className="font-heading text-xl font-bold text-foreground">{exp.title}</h3>
                </div>
                <p className="neon-text-gold font-heading text-lg mb-2">{exp.company}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {exp.period}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>
                </div>
                <motion.div
                  initial={false}
                  animate={{ height: expanded === i ? "auto" : 0, opacity: expanded === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-muted-foreground leading-relaxed pt-2 border-t border-border">
                    {exp.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
